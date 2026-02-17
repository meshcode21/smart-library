import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: Request) {
  // 1. Get the subdomain from the URL (?subdomain=library1)
  const { searchParams } = new URL(request.url);
  const subdomain = searchParams.get('subdomain');

  // 2. Safety Check: If no subdomain is provided, stop here
  if (!subdomain) {
    return NextResponse.json({ error: 'Subdomain is required' }, { status: 400 });
  }

  try {
    /** * 3. The Query
     * We look inside 'public.library_details'. 
     * We use $1 as a placeholder to prevent SQL Injection (security).
     */
    const result = await query(
      'SELECT display_name FROM library_details WHERE subdomain = $1 LIMIT 1',
      [subdomain]
    );

    // 4. If we found the library, send the name back
    if (result.rows.length > 0) {
      return NextResponse.json({ 
        display_name: result.rows[0].display_name
      });
    }

    // 5. If it doesn't exist in our table, return a default
    return NextResponse.json({ 
      display_name: 'Unknown Library' 
    });

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Database failure' }, { status: 500 });
  }
}