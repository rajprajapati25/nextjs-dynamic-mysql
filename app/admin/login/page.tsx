"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    const res = await fetch('/api/auth/admin', {
      method: 'POST',
      body: JSON.stringify({ action: 'login', ...form })
    });
    if (res.ok) {
      router.push('/admin/dashboard');
      router.refresh();
    } else {
      setErr('Invalid system core master validation credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <form onSubmit={handleLogin} className="bg-slate-800 text-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-slate-700 flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center text-emerald-400">Admin Login</h2>
        {err && <div className="text-red-400 bg-red-900/30 text-xs p-3 rounded-lg font-medium">{err}</div>}
        <div>
          <label className="block text-xs text-slate-400 font-semibold mb-1">Admin Email</label>
          <input type="email" placeholder="Enter your admin email" required onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-slate-700 border border-slate-600 p-2.5 rounded-lg outline-none focus:border-emerald-400" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 font-semibold mb-1">Password</label>
          <input type="password" placeholder="Enter your password" required onChange={e => setForm({...form, password: e.target.value})} className="w-full bg-slate-700 border border-slate-600 p-2.5 rounded-lg outline-none focus:border-emerald-400" />
        </div>
        <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold p-2.5 rounded-lg mt-2 transition">Admin Login</button>
      </form>
    </div>
  );
}