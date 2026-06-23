"use client";

import React from 'react';
import { useRouter } from 'next/navigation';

type UserDashboardProps = {
  user: { id: number; name: string } | null;
  onLogout?: () => void;
};

export default function UserDashboard({ user, onLogout }: UserDashboardProps) {
  const router = useRouter();

  const handleLogout = async () => {
    if (onLogout) return onLogout();
    try {
      await fetch('/api/auth/user', { method: 'POST', body: JSON.stringify({ action: 'logout' }) });
    } catch (e) {
      // ignore
    }
    router.push('/user/login');
    router.refresh();
  };
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">User Dashboard</p>
              <h1 className="text-3xl font-bold text-slate-900">Welcome back{user ? `, ${user.name}` : ''}!</h1>
            </div>
            
            {/* Render logout button only if a user is logged in */}
            {user && (
              <button
                onClick={handleLogout}
                className="px-5 py-2.5 bg-red-50 text-red-600 font-medium text-sm rounded-full hover:bg-red-100 transition-colors duration-200 border border-red-200/60"
              >
                Log out
              </button>
            )}
          </div>

          <div className="rounded-3xl bg-slate-100 p-6">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Profile Summary</h2>
            {user ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
                  <p className="text-xs uppercase text-slate-400 tracking-[0.2em]">User ID</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">{user.id}</p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
                  <p className="text-xs uppercase text-slate-400 tracking-[0.2em]">Name</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">{user.name}</p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
                <p className="text-slate-600">No active session found. Please log in again.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}