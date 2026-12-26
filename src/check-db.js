import { sql } from 'drizzle-orm';
import { db, pool } from './db.js';
import { demoUsers } from './schema.js';

try {
  const rows = await db.select().from(demoUsers);
  console.log('demo_users:', rows);

  const result = await db.execute(sql`SELECT version()`);
  console.log('Postgres version:', result.rows[0].version);
} finally {
  await pool.end();
}
