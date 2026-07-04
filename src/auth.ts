import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import GitHub from "next-auth/providers/github"
import { query } from "./lib/db"
import bcrypt from "bcryptjs"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {

        const { email, password } = credentials as { email: string; password: string }

        const user = await query('SELECT * FROM users WHERE email = $1', [email])
        if (user.rows.length === 0) {
          throw new Error("userNotFound")
        }

        const isValidPassword = await bcrypt.compare(password, user.rows[0].password_hash)
        if (!isValidPassword) {
          throw new Error("invalidPassword")
        }

        return {
          id: user.rows[0].id,
          name: user.rows[0].full_name,
          email: user.rows[0].email
        }
      },
    }),
    GitHub
  ],
})