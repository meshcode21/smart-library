import bcrypt from "bcryptjs";
import { query } from "@/lib/db";

export async function POST(request: Request) {
  //Parse the incoming JSON data
  try{

    const { name, email, password } = await request.json();

    const passwordHash = await bcrypt.hash(password, 10);
  
    // Insert the new user into the database
    const result = await query(
      "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3)",
      [name, email, passwordHash]
    );
    
    return Response.json({ message: "Signup successful" });
  }catch(error){
    console.error("Error parsing request body:", error);
    return new Response(JSON.stringify({ message: "Invalid request body" }), { status: 400 });
  }

  
}