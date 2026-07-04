import bcrypt from "bcryptjs";
import { query } from "@/lib/db";
import { NextResponse, NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  //Parse the incoming JSON data
  try{

    const { name, email, password } = await request.json();

    const passwordHash = await bcrypt.hash(password, 10);
  
    // Insert the new user into the database
    await query(
      "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3)",
      [name, email, passwordHash]
    );
    
    return NextResponse.json({ message: "Signup successful" });
  }catch(error){
    console.error("Error parsing request body:", error);
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  }

  
}