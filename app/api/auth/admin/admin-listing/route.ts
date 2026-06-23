import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

// GET: Fetch all data from the database
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');

    if (type === 'admins') {
      // Fetching the plain password column explicitly so it's passed to the frontend
      const admins = await query('SELECT id, name, email, password, created_at FROM admins');
      return NextResponse.json(admins);
    } else {
      const users = await query('SELECT id, name, email, created_at FROM users');
      return NextResponse.json(users);
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch database records' }, { status: 500 });
  }
}

// POST: Create a new account
export async function POST(req: Request) {
  try {
    const { type, name, email, password } = await req.json();
    const table = type === 'admin' ? 'admins' : 'users';
    
    if (!name || !email || !password) {
      return NextResponse.json({ success: false, message: 'Missing fields' }, { status: 400 });
    }

    await query(`INSERT INTO ${table} (name, email, password) VALUES (?, ?, ?)`, [name, email, password]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: 'Email duplicated' }, { status: 400 });
  }
}

// PUT: Save inline edits for administrators natively
export async function PUT(req: Request) {
  try {
    const { id, name, email, password } = await req.json();

    if (!id || !name || !email || !password) {
      return NextResponse.json({ success: false, message: 'Missing required update fields' }, { status: 400 });
    }

    // Direct update ensuring the modified raw password is written to the database
    await query(
      'UPDATE admins SET name = ?, email = ?, password = ? WHERE id = ?', 
      [name, email, password, id]
    );
    
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: 'Failed to update database row' }, { status: 400 });
  }
}

// DELETE: Remove an account row
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    
    if (!id) {
      return NextResponse.json({ success: false, message: 'ID is required' }, { status: 400 });
    }

    await query('DELETE FROM admins WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to delete record' }, { status: 500 });
  }
}