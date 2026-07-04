import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
//     console.log("Running middleware for path:", req.nextUrl.pathname);
//   const { pathname } = req.nextUrl;

//   const publicRoutes = ["/", "/login", "/signup"];

//   // allow public pages
//   if (publicRoutes.includes(pathname)) {
//     return NextResponse.next();
//   }

//   // if user not logged in
//   if (!req.auth) {
//     const loginUrl = new URL("/login", req.url);
//     return NextResponse.redirect(loginUrl);
//   }

  return NextResponse.next();
});

// export const config = {
//   matcher: [
//     "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
//   ],
// };