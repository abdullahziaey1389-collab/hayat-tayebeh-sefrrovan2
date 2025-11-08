import { Client } from 'pg';

async function run() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@db:5432/hayat'
  });
  await client.connect();

  // مثال ساخت جدول ساده (در صورتی که از TypeORM استفاده می‌کنید، این فقط یک fallback تستی است)
  await client.query(`
    CREATE TABLE IF NOT EXISTS schools (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      subdomain TEXT,
      created_at TIMESTAMP DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      school_id INTEGER REFERENCES schools(id),
      role TEXT,
      full_name TEXT,
      email TEXT,
      phone TEXT,
      created_at TIMESTAMP DEFAULT now()
    );
  `);

  // یک مدرسه نمونه
  const res = await client.query(
    'INSERT INTO schools(name, subdomain) VALUES($1, $2) RETURNING id',
    ['مدرسه حیات طیبه (صفرروان۲)', 'hayattayebeh']
  );
  const schoolId = res.rows[0].id;

  // چند کاربر نمونه
  await client.query(
    'INSERT INTO users(school_id, role, full_name, email, phone) VALUES ($1,$2,$3,$4,$5)',
    [schoolId, 'admin', 'مدیر نمونه', 'admin@hayat.local', '+98-900-0000000']
  );
  await client.query(
    'INSERT INTO users(school_id, role, full_name, email, phone) VALUES ($1,$2,$3,$4,$5)',
    [schoolId, 'teacher', 'معلم نمونه', 'teacher@hayat.local', '+98-900-0000001']
  );
  await client.query(
    'INSERT INTO users(school_id, role, full_name, email, phone) VALUES ($1,$2,$3,$4,$5)',
    [schoolId, 'parent', 'والد نمونه', 'parent@hayat.local', '+98-900-0000002']
  );

  console.log('Seed complete. Inserted school id:', schoolId);
  await client.end();
}

run().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});