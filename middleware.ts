import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export function middleware(request : NextRequest){
    const token = request.cookies.get("token")?.value;
    
    const { pathname } = request.nextUrl;

    const publicRoutes = ["/login", "/signup"];

    if(token && publicRoutes.includes(pathname)){
        
        return NextResponse.redirect(new URL("/home", request.url));
    }

    if(!token && pathname.startsWith("/home")){
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher : ["/login", "/signup", "/home/:path"],
}