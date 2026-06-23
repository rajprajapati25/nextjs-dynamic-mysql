import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function POST(req: Request) {
  const { action, name, email, password } = await req.json();

  if (action === 'signup') {
    try {
      await query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password]);
      return NextResponse.json({ success: true, message: 'Signed up successfully' });
    } catch (err: any) {
      return NextResponse.json({ success: false, message: 'Email already exists' }, { status: 400 });
    }
  }

  if (action === 'login') {
    const rows = (await query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password])) as any[];
    if (rows.length > 0) {
      const response = NextResponse.json({ success: true, user: rows[0] });
      response.cookies.set('user_session', JSON.stringify({ id: rows[0].id, name: rows[0].name }), { path: '/' });
      return response;
    }
    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  }

  if (action === 'logout') {
    const response = NextResponse.json({ success: true });
    response.cookies.delete('user_session');
    return response;
  }
}