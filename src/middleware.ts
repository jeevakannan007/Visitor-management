import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";


const protectedRoutes = ["/dashboard"];


export function middleware(req: NextRequest) {
        
  const token = req.cookies.get("auth-token"); 
  const { pathname } = req.nextUrl;

  const res = NextResponse.next();

  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.headers.set("Pragma", "no-cache");
  res.headers.set("Expires", "0");
 
  if (protectedRoutes.includes(pathname) && !token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if ((pathname === "/" || pathname === "/sign-up") && token) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return res; 
}


export const config = {
  matcher: ["/dashboard", "/", "/sign-up"], 
};