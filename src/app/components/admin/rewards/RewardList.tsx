import React, { useState } from 'react';
import { Trophy, Edit3, Trash2, Box, Percent, CalendarDays } from 'lucide-react';
import { ConfirmModal } from '../../ui/ConfirmModal';

export const RewardList = ({ activations, onEdit, onDelete }: any) => {
    const [idToDelete, setIdToDelete] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!idToDelete) return;
        setIsDeleting(true);
        await onDelete(idToDelete);
        setIsDeleting(false);
        setIdToDelete(null);
    };

    return (
        <>
            <div className="grid grid-cols-1 gap-4">
                {activations.map((item: any) => (
                    <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition-all gap-6">
                        <div className="flex items-center gap-5 w-full">
                            <div className="w-20 h-20 rounded-[1.8rem] bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-100 flex-shrink-0 shadow-inner">
                                {item.image_url ? (
                                    <img src={item.image_url} className="w-full h-full object-cover" alt={item.title} />
                                ) : (
                                    <Trophy className="text-gray-200 w-10 h-10" />
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-1">
                                    <h4 className="font-black text-base uppercase text-gray-900 truncate tracking-tighter">
                                        {item.title}
                                    </h4>
                                    <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${item.is_active ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                                        {item.is_active ? 'Activo' : 'Inactivo'}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-y-2 gap-x-4 mt-2">
                                    <div className="flex items-center gap-1.5">
                                        <Box size={12} className="text-[#006847] shrink-0" />
                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">Stock: <span className="text-gray-900">{item.stock}</span></span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Percent size={12} className="text-[#006847] shrink-0" />
                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">Prob: <span className="text-gray-900">{item.probability}%</span></span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <CalendarDays size={12} className="text-[#006847] shrink-0" />
                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">Dura: <span className="text-gray-900">{item.duration} días</span></span>
                                    </div>
                                </div>

                                {item.description && (
                                    <p className="text-[10px] text-gray-400 font-medium mt-2 line-clamp-1 italic">
                                        {item.description}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-2 w-full sm:w-auto border-t sm:border-none pt-4 sm:pt-0 justify-end">
                            <button
                                onClick={() => onEdit(item)}
                                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-green-50/50 sm:bg-gray-50 text-[#006847] sm:text-gray-400 border-none cursor-pointer hover:text-[#006847] hover:bg-green-50 transition-all font-black text-[10px] uppercase tracking-widest"
                            >
                                <Edit3 size={14} className="text-[#006847]" />
                                <span className="sm:hidden">Editar</span>
                            </button>
                            <button
                                onClick={() => setIdToDelete(item.id)}
                                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-red-50/50 sm:bg-gray-50 text-red-600 sm:text-gray-400 border-none cursor-pointer hover:text-red-600 hover:bg-red-50 transition-all font-black text-[10px] uppercase tracking-widest"
                            >
                                <Trash2 size={14} className="text-red-600" />
                                <span className="sm:hidden">Borrar</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <ConfirmModal
                isOpen={!!idToDelete}
                title="¿Eliminar Premio?"
                message="Esta acción no se puede deshacer. El premio desaparecerá del catálogo y del sorteo inmediatamente."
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