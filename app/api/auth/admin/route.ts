import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function POST(req: Request) {
  const { action, email, password } = await req.json();

  if (action === 'login') {
    const rows = (await query('SELECT * FROM admins WHERE email = ? AND password = ?', [email, password])) as any[];
    if (rows.length > 0) {
      const response = NextResponse.json({ success: true });
      response.cookies.set('admin_session', 'active', { path: '/' });
      return response;
    }
    return NextResponse.json({ success: false, message: 'Invalid Admin Credentials' }, { status: 401 });
  }

  if (action === 'logout') {
    const response = NextResponse.json({ success: true });
    response.cookies.delete('admin_session');
    return response;
  }
}