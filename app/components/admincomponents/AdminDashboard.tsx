"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Plus, ShieldCheck } from 'lucide-react';
import UserListing from './UserListing';
import AdminListing from './AdminListing';

export default function AdminDashboard() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);
  
  // Modal states
  const [isOpen, setIsOpen] = useState(false);
  const [modalType, setModalType] = useState<'user' | 'admin'>('user');
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const fetchData = async () => {
    const resUsers = await fetch('/api/auth/admin/user-listing?type=users');
    setUsers(await resUsers.json());
    const resAdmins = await fetch('/api/auth/admin/user-listing?type=admins');
    setAdmins(await resAdmins.json());
  };

  useEffect(() => { fetchData(); }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/admin', { method: 'POST', body: JSON.stringify({ action: 'logout' }) });
    router.push('/admin/login');
    router.refresh();
  };

  const openAddModal = (type: 'user' | 'admin') => {
    setModalType(type);
    setEditId(null);
    setForm({ name: '', email: '', password: '' });
    setIsOpen(true);
  };

  const openEditModal = (item: any, type: 'user' | 'admin') => {
    setModalType(type);
    setEditId(item.id);
    setForm({ name: item.name, email: item.email, password: '' });
    setIsOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editId ? 'PUT' : 'POST';
    const payload = editId ? { type: modalType, id: editId, ...form } : { type: modalType, ...form };

    const endpoint = modalType === 'admin' ? '/api/auth/admin/admin-listing' : '/api/auth/admin/user-listing';
    const res = await fetch(endpoint, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      setIsOpen(false);
      fetchData();
    } else {
      alert("An action error occurred. Check input values.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2 font-bold text-xl tracking-wide text-emerald-400">
          <ShieldCheck /> Admin Core Console
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition">
          <LogOut size={16} /> Secure Exit
        </button>
      </nav>

      <main className="p-6 max-w-6xl w-full mx-auto flex flex-col gap-8 flex-1">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800">User Master Control</h2>
            <button onClick={() => openAddModal('user')} className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-2 rounded-lg font-semibold transition"><Plus size={14}/> Add User</button>
          </div>
          <UserListing data={users} onRefresh={fetchData} onEdit={openEditModal} />
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800">Administrator Credentials</h2>
            <button onClick={() => openAddModal('admin')} className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3 py-2 rounded-lg font-semibold transition"><Plus size={14}/> Add Admin</button>
          </div>
          <AdminListing data={admins} onRefresh={fetchData} onEdit={openEditModal} />
        </div>
      </main>

      {/* Insert & Update Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full flex flex-col gap-4 border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-slate-800 uppercase tracking-wide">{editId ? 'Modify' : 'Add New'} {modalType}</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Full Name</label>
              <input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full text-black border p-2 rounded-lg outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Email</label>
              <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full text-black border p-2 rounded-lg outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Password {editId && '(Leave blank to retain original)'}</label>
              <input type="password" required={!editId} value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full text-black border p-2 rounded-lg outline-none focus:border-indigo-500" />
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 border rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700">Save Entry</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}