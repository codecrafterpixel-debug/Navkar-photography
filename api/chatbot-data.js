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

  const { type } = req.query; // 'availability', 'bookings', or 'waiting'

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

    // Ensure chatbot tables exist
    await sql`
      CREATE TABLE IF NOT EXISTS karan_availability (
        id VARCHAR(100) PRIMARY KEY,
        date VARCHAR(20) NOT NULL,
        start_time VARCHAR(10) NOT NULL,
        end_time VARCHAR(10) NOT NULL,
        title TEXT,
        is_full_day BOOLEAN DEFAULT FALSE,
        auto_blocked BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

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
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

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
      if (type === 'availability') {
        const rows = await sql`SELECT * FROM karan_availability ORDER BY date ASC;`;
        return res.status(200).json(rows);
      } else if (type === 'bookings') {
        const rows = await sql`SELECT * FROM karan_bookings ORDER BY created_at DESC;`;
        return res.status(200).json(rows);
      } else if (type === 'waiting') {
        const rows = await sql`SELECT * FROM karan_waiting_list ORDER BY created_at DESC;`;
        return res.status(200).json(rows);
      }
      return res.status(400).json({ error: 'Invalid type parameter' });
    }

    if (req.method === 'POST') {
      const data = req.body;
      if (type === 'availability') {
        await sql`
          INSERT INTO karan_availability (id, date, start_time, end_time, title, is_full_day, auto_blocked)
          VALUES (${data.id}, ${data.date}, ${data.startTime}, ${data.endTime}, ${data.title}, ${data.isFullDay || false}, ${data.autoBlocked || false})
          ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title;
        `;
        return res.status(200).json({ success: true });
      } else if (type === 'bookings') {
        await sql`
          INSERT INTO karan_bookings (id, name, mobile, shoot_type, location, indoor_outdoor, photos_video, style, budget, date, time_slot)
          VALUES (${data.id}, ${data.name}, ${data.mobile}, ${data.shootType}, ${data.location}, ${data.indoorOutdoor}, ${data.photosVideo}, ${data.style}, ${data.budget}, ${data.date}, ${data.timeSlot});
        `;
        return res.status(200).json({ success: true });
      } else if (type === 'waiting') {
        await sql`
          INSERT INTO karan_waiting_list (id, name, mobile, wanted_date, wanted_time_slot, shoot_type)
          VALUES (${data.id}, ${data.name}, ${data.mobile}, ${data.wantedDate}, ${data.wantedTimeSlot}, ${data.shootType});
        `;
        return res.status(200).json({ success: true });
      }
      return res.status(400).json({ error: 'Invalid type parameter' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Chatbot API error:', err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
