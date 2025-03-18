import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Define protected routes
const protectedRoutes = ["/dashboard"];
console.log("MIDDLEWARE");

export function middleware(req: NextRequest) {
    console.log("middleware ::",req);
    
  const token = req.cookies.get("authToken")?.value; // Retrieve session token from cookies
  const { pathname } = req.nextUrl;

  // // Redirect unauthenticated users trying to access protected routes
  // if (protectedRoutes.includes(pathname) && !token) {
  //   return NextResponse.redirect(new URL("/", req.url));
  // }

  // Prevent authenticated users from accessing the sign-in page
  if (pathname === "/signin" && token) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next(); // Proceed to the requested page
}


export const config = {
  matcher: ["/dashboard", "/"], 
};