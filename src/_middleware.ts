import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';
import { auth } from './auth';

export default auth((request) => {
  console.log("Running middleware for path:", request.nextUrl.pathname)
  const pathname = request.nextUrl.pathname

  const publicRoutes = ["/", "/login", "/signup", "/not-found-library"]

  if (publicRoutes.includes(pathname)) return NextResponse.next();

  if (!request.auth) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  console.log("Authenticated:", request.auth.user)
})

export { auth as middleware }

// export async function middleware(request: NextRequest) {
//   // skip middleware for landing page
//   const pathname = request.nextUrl.pathname;
//   if (pathname === '/' || pathname === '/login' || pathname === '/signup' || pathname === '/not-found-library') {
//     return NextResponse.next();
//   }

//   // redirect to login page is user is not authenticated.
//   const session = await auth();
//   if (!session) {
//     return NextResponse.redirect(new URL('/login', request.url));
//   }

//   console.log("Middleware session:", session);
//   console.log("Running middleware for path:", request.nextUrl.pathname);

//   // const hostname = request.headers.get('host') || '';
//   // const parts = hostname.split('.');
//   // const originUrl = request.nextUrl.origin;

//   // const isSubdomain = parts.length > 1 && parts[0] !== 'localhost' && parts[0] !== 'www';

//   // // 1. If NO subdomain, we are on the landing page. Let it through.
//   // if (!isSubdomain) {
//   //   console.log("Skipping middleware due to no subdomain...")
//   //   return NextResponse.next();
//   // }

//   // const subdomain = parts[0];

//   // try {
//   //   console.log(`Middleware: Fetching library details for subdomain "${subdomain}" from ${originUrl}...`);
//   //   // We use localhost:3000 explicitly for the API call to ensure it hits the main server
//   //   const res = await fetch(`${originUrl}/api/get-lib-details?subdomain=${subdomain}`);
//   //   const data = await res.json();

//   //   if (data && data.display_name && data.display_name !== 'Unknown Library') {
//   //     const response = NextResponse.next();

//   //     // Set Cookies
//   //     response.cookies.set('library-name', data.display_name, { path: '/' });
//   //     response.cookies.set('library-subdomain', subdomain, { path: '/' });

//   //     // Set DB Header
//   //     response.headers.set('x-tenant-schema', subdomain);

//   //     return response;
//   //   } else {
//   //     // ⚡ BREAKOUT logic: Send them back to the main domain
//   //     return NextResponse.redirect(`${originUrl}/not-found-library`);
//   //   }
//   // } catch (e) {
//   //   console.error("Middleware fetch error", e);
//   //   return NextResponse.next();
//   // }

// }

// export { auth as middleware } from "@/auth"

export const config = {
  matcher: [
    // '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};