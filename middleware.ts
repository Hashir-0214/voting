import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySession } from './lib/auth';

export async function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // Public paths
    if (path === '/' || path.startsWith('/login') || path.startsWith('/admin/login')) {
        return NextResponse.next();
    }

    const session = await verifySession(request.cookies.get('session_token')?.value || '');

    // Admin routes
    if (path.startsWith('/admin')) {
        if (!session || session.role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }
    }

    // Voter routes
    if (path.startsWith('/vote')) {
        if (!session || session.role !== 'VOTER') {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/vote/:path*'],
};
