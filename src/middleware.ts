import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";


const protectedRoutes = ["/dashboard"];
console.log("MIDDLEWARE");

export function middleware(req: NextRequest) {
    
    
    
  const token = req.cookies.get("auth-token"); 
  const { pathname } = req.nextUrl;
 
  

  if (protectedRoutes.includes(pathname) && !token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (pathname === "/" && token) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next(); 
}


export const config = {
  matcher: ["/dashboard", "/"], 
};