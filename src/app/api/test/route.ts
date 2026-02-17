import { pool } from "@/lib/db";
export async function GET() {
  try{
    const res = await pool.query("SELECT now()");
    return new Response(
      JSON.stringify({
        message: "Hello, World!",
        time: res.rows[0].now
      }),
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
  catch(err){
    console.error('Database Error:', err);
    return new Response(
      JSON.stringify({
        message: "Error connecting to the database",
        error: err instanceof Error ? err.message : String(err)
      }),
      { status: 500 }
    );
  }
}