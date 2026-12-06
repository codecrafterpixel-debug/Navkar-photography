import { getDb, getDatabaseUrl } from './db.js';

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST,DELETE');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { type, id } = req.query; // 'bookings' or 'waiting'

  const dbUrl = getDatabaseUrl();
  if (!dbUrl) {
    // Return graceful notice so frontend seamlessly relies on LocalStorage
    return res.status(200).json({
      status: 'local_storage_mode',
      message: 'No DATABASE_URL configured in Vercel. Using LocalStorage persistence.'
    });
  }

  try {
    const sql = getDb();

    // Ensure bookings & waiting tables exist (preserving existing karan_bookings table for backward compatibility)
    await sql`
      CREATE TABLE IF NOT EXISTS karan_bookings (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        mobile VARCHAR(30) NOT NULL,
        shoot_type VARCHAR(100),
        location TEXT,
        indoor_outdoor VARCHAR(50),
        photos_video VARCHAR(50),
        style VARCHAR(50),
        budget VARCHAR(50),
        date VARCHAR(20),
        time_slot VARCHAR(50),
        preferred_time VARCHAR(100),
        language VARCHAR(20),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Ensure new columns exist on existing deployments
    await sql`ALTER TABLE karan_bookings ADD COLUMN IF NOT EXISTS preferred_time VARCHAR(100);`;
    await sql`ALTER TABLE karan_bookings ADD COLUMN IF NOT EXISTS language VARCHAR(20);`;

    await sql`
      CREATE TABLE IF NOT EXISTS karan_waiting_list (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        mobile VARCHAR(30) NOT NULL,
        wanted_date VARCHAR(30),
        wanted_time_slot VARCHAR(50),
        shoot_type VARCHAR(100),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    if (req.method === 'GET') {
      if (type === 'bookings') {
        const rows = await sql`SELECT * FROM karan_bookings ORDER BY created_at DESC;`;
        return res.status(200).json(rows);
      } else if (type === 'waiting') {
        const rows = await sql`SELECT * FROM karan_waiting_list ORDER BY created_at DESC;`;
        return res.status(200).json(rows);
      }
      return res.status(400).json({ error: 'Invalid type parameter' });
    }

    if (req.method === 'POST') {
      const data = req.body || {};
      if (type === 'bookings') {
        const eventVal = data.event || data.shootType || '';
        const venueVal = data.venue || data.location || '';
        const timingsVal = data.timings || data.timeSlot || '';
        const prefTimeVal = data.preferredTime || '';
        const budgetVal = data.preferredBudget || data.budget || '';
        const langVal = data.language || '';

        await sql`
          INSERT INTO karan_bookings (id, name, mobile, shoot_type, location, indoor_outdoor, photos_video, style, budget, date, time_slot, preferred_time, language)
          VALUES (${data.id}, ${data.name}, ${data.mobile}, ${eventVal}, ${venueVal}, ${''}, ${''}, ${''}, ${budgetVal}, ${data.date}, ${timingsVal}, ${prefTimeVal}, ${langVal})
          ON CONFLICT (id) DO NOTHING;
        `;
        return res.status(200).json({ success: true });
      } else if (type === 'waiting') {
        await sql`
          INSERT INTO karan_waiting_list (id, name, mobile, wanted_date, wanted_time_slot, shoot_type)
          VALUES (${data.id}, ${data.name}, ${data.mobile}, ${data.wantedDate}, ${data.wantedTimeSlot}, ${data.shootType})
          ON CONFLICT (id) DO NOTHING;
        `;
        return res.status(200).json({ success: true });
      }
      return res.status(400).json({ error: 'Invalid type parameter' });
    }

    if (req.method === 'DELETE') {
      if (type === 'bookings' && id) {
        await sql`DELETE FROM karan_bookings WHERE id = ${id};`;
        return res.status(200).json({ success: true });
      } else if (type === 'waiting' && id) {
        await sql`DELETE FROM karan_waiting_list WHERE id = ${id};`;
        return res.status(200).json({ success: true });
      }
      return res.status(400).json({ error: 'Invalid type or missing id' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Chatbot API error:', err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
