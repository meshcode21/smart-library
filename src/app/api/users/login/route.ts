import { query } from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        console.log("emain:", email);
        console.log("password:", password);

        const result = await query("SELECT * FROM users WHERE email = $1", [email]);

        if (result.rows.length === 0) {
            return NextResponse.json({ message: "Invalid email" }, { status: 401 });
        }
        
        const user = result.rows[0];
        // console.log("User from DB:", user);
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        
        console.log("user hased passoword", await bcrypt.hash(password, 10));
        console.log("password from db:", user.password_hash);
        console.log("is password valid:", isPasswordValid);

        if (!isPasswordValid) {
            console.log("here 1");
            return NextResponse.json({ message: "Invalid password" },{status: 401 });
        }
        
        return NextResponse.json(
            {
                message: "Login successful",
                user: {
                    id: user.id,
                    full_name: user.full_name,
                    email: user.email
                }
            }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: "Login failed", error: error.message }, { status: 500 });
    }

}