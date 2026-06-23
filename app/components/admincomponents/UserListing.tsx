"use client";
import { useState } from 'react';
import { Trash2, Edit, Check, X } from 'lucide-react';

export default function UserListing({ data, onRefresh }: { data: any[], onRefresh: () => void }) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', password: '' });

  const startEdit = (user: any) => {
    setEditingId(user.id);
    setEditForm({ 
      name: user.name, 
      email: user.email, 
      password: user.password || '' // Fallback to empty string if null
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleSave = async (id: number) => {
    try {
      await fetch('/api/auth/admin/user-listing', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'user', id, ...editForm }),
      });
      setEditingId(null);
      onRefresh();
    } catch (error) {
      console.error("Failed to update user:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this user?")) {
      await fetch('/api/auth/admin/user-listing', { 
        method: 'DELETE', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ type: 'user', id }) 
      });
      onRefresh();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden border border-slate-200 w-full">
      <div className="p-4 border-b bg-slate-50 font-semibold text-slate-700">Registered Users Listing</div>
      
      <table className="w-full text-left border-collapse table-fixed">
        <thead>
          <tr className="bg-slate-100 text-slate-600 uppercase text-xs tracking-wider border-b">
            <th className="p-4 w-[10%]">ID</th>
            <th className="p-4 w-[25%]">Name</th>
            <th className="p-4 w-[30%]">Email</th>
            <th className="p-4 w-[20%]">Password</th>
            <th className="p-4 w-[15%] text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
          {data.map((user) => {
            const isEditing = editingId === user.id;

            return (
              <tr key={user.id} className={`hover:bg-slate-50 ${isEditing ? 'bg-blue-50/40 hover:bg-blue-50/40' : ''}`}>
                {/* ID Column */}
                <td className="p-4 font-mono text-xs truncate">{user.id}</td>

                {/* Name Column */}
                <td className="p-4 truncate">
                  {isEditing ? (
                    <input
                      type="text"
                      className="w-full px-2 py-1 text-sm border border-slate-300 rounded focus:outline-none focus:border-blue-500 bg-white box-border"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    />
                  ) : (
                    <span className="font-medium">{user.name}</span>
                  )}
                </td>

                {/* Email Column */}
                <td className="p-4 truncate">
                  {isEditing ? (
                    <input
                      type="email"
                      className="w-full px-2 py-1 text-sm border border-slate-300 rounded focus:outline-none focus:border-blue-500 bg-white box-border"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    />
                  ) : (
                    <span>{user.email}</span>
                  )}
                </td>

                {/* Password Column */}
                <td className="p-4 truncate">
                  {isEditing ? (
                    <input
                      type="text" // Kept as text during edit so you can explicitly see what you're typing
                      className="w-full px-2 py-1 text-sm border border-slate-300 rounded focus:outline-none focus:border-blue-500 bg-white box-border"
                      value={editForm.password}
                      onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                    />
                  ) : (
                    <span className="font-mono text-xs text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                      {user.password}
                    </span>
                  )}
                </td>

                {/* Actions Column */}
                <td className="p-4">
                  <div className="flex gap-2 justify-center items-center">
                    {isEditing ? (
                      <>
                        <button 
                          onClick={() => handleSave(user.id)} 
                          className="text-green-600 hover:bg-green-50 p-1.5 rounded"
                          title="Save"
                        >
                          <Check size={16} />
                        </button>
                        <button 
                          onClick={cancelEdit} 
                          className="text-slate-500 hover:bg-slate-100 p-1.5 rounded"
                          title="Cancel"
                        >
                          <X size={16} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => startEdit(user)} 
                          className="text-blue-600 hover:bg-blue-50 p-1.5 rounded"
                          title="Edit inline"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(user.id)} 
                          className="text-red-600 hover:bg-red-50 p-1.5 rounded"
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}