import { Pool, PoolClient } from 'pg';
import { headers } from 'next/headers';

// 1. Create a "Pool" - this is a group of connections that stay open
// so your app doesn't have to restart a connection every single time.
export const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT), // We turn the string "5432" into a number
});

export async function query(text: string, params?: any[]) {
  // 2. Grab the header we set in middleware.ts
  const headerList = await headers();
  const schema = headerList.get('x-tenant-schema') || 'public';

  // 3. Get a single connection (client) from the pool
  const client: PoolClient = await pool.connect();

  try {
    // 4. The Magic Trick: Tell Postgres to look ONLY in this schema.
    // We use double quotes "" around the schema name to prevent SQL errors 
    // if a library name has a hyphen or space.
    await client.query(`SET search_path TO "${schema}"`);

    // 5. Execute your actual query
    const res = await client.query(text, params);
    return res;
  } catch (error) {
    console.error('Database Error:', error);
    throw error;
  } finally {
    // 6. VERY IMPORTANT: Release the client back to the pool 
    // so other users can use it.
    client.release();
  }
}