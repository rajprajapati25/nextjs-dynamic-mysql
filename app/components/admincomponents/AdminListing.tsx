"use client";
import { useState } from 'react';
import { Trash2, Edit, Check, X } from 'lucide-react';

export default function AdminListing({ data, onRefresh }: { data: any[], onRefresh: () => void }) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', password: '' });

  const startEdit = (admin: any) => {
    setEditingId(admin.id);
    // Directly pre-fills the editing inputs with the fetched plain text password
    setEditForm({ name: admin.name, email: admin.email, password: admin.password || '' });
  };

  const cancelEdit = () => {
    setEditingId(null);
  };
  

  const handleSave = async (id: number) => {
    try {
      const response = await fetch('/api/auth/admin/admin-listing', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          id, 
          name: editForm.name, 
          email: editForm.email,
          password: editForm.password
        }),
      });

      if (response.ok) {
        setEditingId(null);
        onRefresh();
      } else {
        console.error("Server rejected the update.");
      }
    } catch (error) {
      console.error("Failed to update administrator row:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this administrator permanently?")) {
      await fetch('/api/auth/admin/admin-listing', { 
        method: 'DELETE', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ id }) 
      });
      onRefresh();
    }
  };

  

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden border border-slate-200 w-full">
      <div className="p-4 border-b bg-slate-50 font-semibold text-slate-700">System Administrators Listing</div>
      
      {/* table-fixed layout locks widths to eliminate visual stretching */}
      <table className="w-full text-left border-collapse table-fixed">
        <thead>
          <tr className="bg-slate-100 text-slate-600 uppercase text-xs tracking-wider border-b">
            <th className="p-4 w-[12%]">ID</th>
            <th className="p-4 w-[26%]">Name</th>
            <th className="p-4 w-[26%]">Email</th>
            <th className="p-4 w-[24%]">Password</th>
            <th className="p-4 w-[12%] text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
          {data.map((admin) => {
            const isEditing = editingId === admin.id;

            return (
              <tr key={admin.id} className={`hover:bg-slate-50 ${isEditing ? 'bg-blue-50/40 hover:bg-blue-50/40' : ''}`}>
                {/* ID Column */}
                <td className="p-4 font-mono text-xs truncate">{admin.id}</td>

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
                    <span className="font-medium">{admin.name}</span>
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
                    <span>{admin.email}</span>
                  )}
                </td>

                {/* Password Column - Kept in visible plain text */}
                <td className="p-4 truncate">
                  {isEditing ? (
                    <input
                      type="text"
                      className="w-full px-2 py-1 text-sm border border-slate-300 rounded focus:outline-none focus:border-blue-500 bg-white box-border"
                      value={editForm.password}
                      onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                    />
                  ) : (
                    <span className="font-mono text-xs text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                      {admin.password}
                    </span>
                  )}
                </td>

                {/* Actions Column */}
                <td className="p-4">
                  <div className="flex gap-2 justify-center items-center">
                    {isEditing ? (
                      <>
                        <button 
                          onClick={() => handleSave(admin.id)} 
                          className="text-green-600 hover:bg-green-50 p-1.5 rounded"
                          title="Save Changes"
                        >
                          <Check size={16} />
                        </button>
                        <button 
                          onClick={cancelEdit} 
                          className="text-slate-500 hover:bg-slate-100 p-1.5 rounded"
                          title="Cancel Changes"
                        >
                          <X size={16} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => startEdit(admin)} 
                          className="text-blue-600 hover:bg-blue-50 p-1.5 rounded"
                          title="Edit Row Inline"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(admin.id)} 
                          className="text-red-600 hover:bg-red-50 p-1.5 rounded"
                          title="Delete Administrator"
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