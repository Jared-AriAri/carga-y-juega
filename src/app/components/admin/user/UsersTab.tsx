import React, { useState } from 'react';
import {
    User,
    Shield,
    UserX,
    Phone,
    Zap,
    Search,
    X,
    Filter,
    Trash2
} from 'lucide-react';
import { ConfirmModal } from '../../ui/ConfirmModal';

export const UsersTab = ({
    users,
    toggleUserAdmin,
    deleteUser,
    onRefresh
}: any) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');
    const [idToDelete, setIdToDelete] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const filteredUsers =
        users?.filter((u: any) => {
            const matchesSearch =
                (u.full_name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                (u.email?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                (u.phone || '').includes(searchTerm);

            const matchesFilter =
                activeFilter === 'all' || u.role === activeFilter;

            return matchesSearch && matchesFilter;
        }) || [];

    const handleRoleChange = async (userId: string, newRole: string) => {
        if (!toggleUserAdmin) return;
        try {
            await toggleUserAdmin(userId, newRole);
            if (onRefresh) onRefresh();
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async () => {
        if (!idToDelete || !deleteUser) return;
        setIsDeleting(true);
        try {
            await deleteUser(idToDelete);
            if (onRefresh) onRefresh();
        } catch (error) {
            console.error(error);
        } finally {
            setIsDeleting(false);
            setIdToDelete(null);
        }
    };

    return (
        <>
            <div className="space-y-6">
                <div className="flex flex-col gap-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                            <Search className="w-5 h-5 text-gray-400 group-focus-within:text-[#F97316] transition-colors" />
                        </div>

                        <input
                            type="text"
                            placeholder="BUSCAR POR NOMBRE, EMAIL O TELÉFONO..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border border-[#E5E7EB] rounded-[2rem] py-5 pl-14 pr-14 font-black text-[10px] uppercase tracking-widest focus:ring-2 focus:ring-[#F97316]/20 outline-none transition-all shadow-sm"
                        />

                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="absolute inset-y-0 right-6 flex items-center bg-transparent border-none cursor-pointer"
                            >
                                <X className="w-4 h-4 text-gray-400 hover:text-[#DC2626]" />
                            </button>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-2 items-center">
                        <div className="flex items-center gap-2 mr-2">
                            <Filter className="w-3 h-3 text-gray-400" />
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                Filtrar:
                            </span>
                        </div>

                        {[
                            { id: 'all', label: 'Todos' },
                            { id: 'cliente', label: 'Usuarios' },
                            { id: 'despachador', label: 'Despachadores' },
                            { id: 'admin', label: 'Admins' }
                        ].map((f) => (
                            <button
                                key={f.id}
                                onClick={() => setActiveFilter(f.id)}
                                className={`px-5 py-2.5 rounded-full border-none font-black text-[8px] uppercase tracking-widest cursor-pointer transition-all ${activeFilter === f.id
                                    ? 'bg-[#1A1A1A] text-white shadow-lg'
                                    : 'bg-white text-gray-400 border border-[#E5E7EB] hover:bg-gray-50'
                                    }`}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    {filteredUsers.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-gray-300">
                            <UserX className="w-12 h-12 mb-4 opacity-20" />
                            <p className="font-black text-[10px] uppercase tracking-[0.3em]">
                                Sin registros coincidentes
                            </p>
                        </div>
                    ) : (
                        filteredUsers.map((u: any) => (
                            <div
                                key={u.id}
                                className="flex flex-col gap-4 p-4 sm:p-6 bg-white rounded-[2rem] border border-[#E5E7EB] hover:border-[#F97316]/30 hover:shadow-md transition-all"
                            >
                                <div className="flex items-start gap-4 min-w-0">
                                    <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center border border-[#E5E7EB] overflow-hidden shadow-sm shrink-0">
                                        {u.avatar_url ? (
                                            <img
                                                src={u.avatar_url}
                                                className="w-full h-full object-cover"
                                                alt=""
                                            />
                                        ) : (
                                            <User className="text-gray-300 w-7 h-7" />
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                                            <p
                                                className="font-black text-sm uppercase text-[#1A1A1A] truncate"
                                                title={u.full_name}
                                            >
                                                {u.full_name || 'Sin Nombre'}
                                            </p>

                                            {u.role === 'admin' && (
                                                <span className="bg-[#DC2626]/10 text-[#DC2626] p-1 rounded-lg shrink-0">
                                                    <Shield className="w-3 h-3" />
                                                </span>
                                            )}

                                            {u.role === 'despachador' && (
                                                <span className="bg-[#F97316]/10 text-[#F97316] p-1 rounded-lg shrink-0">
                                                    <Zap className="w-3 h-3 fill-current" />
                                                </span>
                                            )}
                                        </div>

                                        <div className="space-y-1 min-w-0">
                                            <p
                                                className="text-[10px] font-bold text-gray-400 truncate"
                                                title={u.email}
                                            >
                                                {u.email}
                                            </p>

                                            {u.phone && (
                                                <p className="text-[10px] font-black text-[#1A1A1A] flex items-center gap-1.5 break-all">
                                                    <Phone className="w-3 h-3 text-[#F97316] shrink-0" />
                                                    {u.phone}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className={`grid ${deleteUser ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-2`}>
                                    <button
                                        onClick={() => handleRoleChange(u.id, 'cliente')}
                                        className={`px-4 py-3 rounded-xl border font-black text-[8px] uppercase cursor-pointer transition-all ${u.role === 'cliente'
                                            ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-md'
                                            : 'bg-white text-gray-400 border-[#E5E7EB] hover:text-[#1A1A1A]'
                                            }`}
                                    >
                                        Usuario
                                    </button>

                                    <button
                                        onClick={() => handleRoleChange(u.id, 'despachador')}
                                        className={`px-4 py-3 rounded-xl border font-black text-[8px] uppercase cursor-pointer transition-all ${u.role === 'despachador'
                                            ? 'bg-[#F97316] text-white border-[#F97316] shadow-lg shadow-[#F97316]/20'
                                            : 'bg-white text-[#F97316]/60 border-[#F97316]/20 hover:bg-[#F97316]/5'
                                            }`}
                                    >
                                        Despachador
                                    </button>

                                    <button
                                        onClick={() => handleRoleChange(u.id, 'admin')}
                                        className={`px-4 py-3 rounded-xl border font-black text-[8px] uppercase cursor-pointer transition-all ${u.role === 'admin'
                                            ? 'bg-[#DC2626] text-white border-[#DC2626] shadow-lg shadow-[#DC2626]/20'
                                            : 'bg-white text-[#DC2626]/60 border-[#DC2626]/20 hover:bg-[#DC2626]/5'
                                            }`}
                                    >
                                        Admin
                                    </button>

                                    {deleteUser && (
                                        <button
                                            onClick={() => setIdToDelete(u.id)}
                                            className="px-4 py-3 rounded-xl border border-[#DC2626]/20 bg-white text-[#DC2626] hover:bg-[#DC2626]/5 transition-all flex items-center justify-center gap-2 font-black text-[8px] uppercase"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                            Eliminar
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <ConfirmModal
                isOpen={!!idToDelete}
                title="¿Eliminar Usuario?"
                message="Esta acción no se puede deshacer. El usuario y todos sus accesos asociados serán eliminados permanentemente de la plataforma de raíz."
                confirmText="Sí, Eliminar de Raíz"
                cancelText="No, Mantenerlo"
                isLoading={isDeleting}
                onConfirm={handleDelete}
                onCancel={() => setIdToDelete(null)}
                variant="danger"
            />
        </>
    );
};