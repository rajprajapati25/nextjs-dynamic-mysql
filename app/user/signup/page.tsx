"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function UserSignup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    const res = await fetch('/api/auth/user', {
      method: 'POST',
      body: JSON.stringify({ action: 'signup', ...form })
    });
    if (res.ok) {
      alert('Account registered successfully! Proceeding to authentication.');
      router.push('/user/login');
    } else {
      const data = await res.json();
      setErr(data.message || 'Error occurred.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <form onSubmit={handleSignup} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-slate-100 flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center text-slate-800">Create Account</h2>
        {err && <div className="text-red-600 bg-red-50 text-xs p-3 rounded-lg font-medium">{err}</div>}
        <div>
          <label className="block text-xs text-slate-500 font-semibold mb-1">Username</label>
          <input type="text" placeholder="Enter your username" required onChange={e => setForm({...form, name: e.target.value})} className="w-full border p-2.5 text-black rounded-lg outline-none focus:border-indigo-500" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 font-semibold mb-1">User Email ID</label>
          <input type="email" placeholder="Enter your email" required onChange={e => setForm({...form, email: e.target.value})} className="w-full border p-2.5 text-black rounded-lg outline-none focus:border-indigo-500" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 font-semibold mb-1">Password</label>
          <input type="password" placeholder="Enter your password" required onChange={e => setForm({...form, password: e.target.value})} className="w-full border p-2.5 text-black rounded-lg outline-none focus:border-indigo-500" />
        </div>
        <button type="submit" className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold p-2.5 rounded-lg mt-2 transition">Create Account</button>
        <p className="text-xs text-center text-slate-500 mt-2">Active profile exists? <Link href="/user/login" className="text-indigo-600 font-bold hover:underline">Log in</Link></p>
      </form>
    </div>
  );
}