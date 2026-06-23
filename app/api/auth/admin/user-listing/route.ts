import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type'); // 'users' or 'admins'

  if (type === 'admins') {
    // Added password field to SELECT statement
    const admins = await query('SELECT id, name, email, password, created_at FROM admins');
    return NextResponse.json(admins);
  } else {
    // Added password field to SELECT statement
    const users = await query('SELECT id, name, email, password, created_at FROM users');
    return NextResponse.json(users);
  }
}

export async function POST(req: Request) {
  const { type, name, email, password } = await req.json();
  const table = type?.startsWith('admin') ? 'admins' : 'users';
  try {
    await query(`INSERT INTO ${table} (name, email, password) VALUES (?, ?, ?)`, [name, email, password]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: 'Email duplicated' }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  const { type, id, name, email, password } = await req.json();
  const table = type?.startsWith('admin') ? 'admins' : 'users';
  try {
    if (password) {
      await query(`UPDATE ${table} SET name=?, email=?, password=? WHERE id=?`, [name, email, password, id]);
    } else {
      await query(`UPDATE ${table} SET name=?, email=? WHERE id=?`, [name, email, id]);
    }
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const { type, id } = await req.json();
  const table = type?.startsWith('admin') ? 'admins' : 'users';
  await query(`DELETE FROM ${table} WHERE id = ?`, [id]);
  return NextResponse.json({ success: true });
}