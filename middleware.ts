// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // NO "await" is needed inside the NextRequest object
  const adminSession = request.cookies.get('admin_session')?.value;
  const userSession = request.cookies.get('user_session')?.value;

  // Restrict access to admin dashboard if not logged in
  if (path.startsWith('/admin/dashboard') && !adminSession) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  // Restrict access to user dashboard if not logged in
  if (path.startsWith('/user/dashboard') && !userSession) {
    return NextResponse.redirect(new URL('/user/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/user/:path*'],
};