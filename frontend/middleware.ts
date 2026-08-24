import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value;
    const userCookie = request.cookies.get('user')?.value;
    
    let user = { role: '' };
    try {
        if (userCookie) {
            user = JSON.parse(userCookie);
        }
    } catch (e) {
        user = { role: '' };
    }

    const url = request.nextUrl.clone();
    const pathname = url.pathname;

    // Agar koi admin routes par ja raha hai bina token ya admin role ke
    if (pathname.startsWith('/admin')) {
        if (!token || user.role !== 'admin') {
            url.pathname = '/login';
            return NextResponse.redirect(url);
        }
    }

    // Teacher routes ke liye
    if (pathname.startsWith('/teacher')) {
        if (!token || user.role !== 'teacher') {
            url.pathname = '/login';
            return NextResponse.redirect(url);
        }
    }

    // Student routes ke liye
    if (pathname.startsWith('/student')) {
        if (!token || user.role !== 'student') {
            url.pathname = '/login';
            return NextResponse.redirect(url);
        }
    }

    return NextResponse.next();
}

// Middleware kahan kahan chalega uska path matcher
export const config = {
    matcher: ['/admin/:path*', '/teacher/:path*', '/student/:path*'],
};