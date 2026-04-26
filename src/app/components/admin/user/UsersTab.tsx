import React from 'react';
import { User, Shield, UserX } from 'lucide-react';

export const UsersTab = ({ users, toggleUserAdmin }: any) => {
    if (!users || users.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-gray-300">
                <UserX className="w-12 h-12 mb-4 opacity-20" />
                <p className="font-black text-[10px] uppercase tracking-[0.3em]">No se encontraron socios</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {users.map((u: any) => (
                <div key={u.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-[2.5rem] border border-transparent hover:border-gray-100 transition-all">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center border border-gray-100 overflow-hidden shadow-sm">
                            {u.avatar_url ? (
                                <img src={u.avatar_url} className="w-full h-full object-cover" alt="" />
                            ) : (
                                <User className="text-gray-300 w-6 h-6" />
                            )}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <p className="font-black text-sm uppercase text-gray-900">
                                    {u.full_name || 'Socio Anónimo'}
                                </p>
                                {u.role === 'admin' && <Shield className="w-3 h-3 text-[#006847]" />}
                            </div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                                {u.email}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => toggleUserAdmin(u.id, u.role !== 'admin')}
                        className={`px-6 py-3 rounded-xl border-none font-black text-[9px] uppercase cursor-pointer transition-all shadow-sm ${u.role === 'admin'
                                ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                : 'bg-[#006847]/5 text-[#006847] hover:bg-[#006847]/10'
                            }`}
                    >
                        {u.role === 'admin' ? 'Revocar Admin' : 'Hacer Admin'}
                    </button>
                </div>
            ))}
        </div>
    );
};