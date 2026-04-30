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
                    <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-white rounded-[2.5rem] border border-[#E5E7EB] shadow-sm hover:shadow-md hover:border-[#F97316]/30 transition-all gap-6">
                        <div className="flex items-center gap-5 w-full">
                            <div className="w-20 h-20 rounded-[1.8rem] bg-[#F3F4F6] flex items-center justify-center overflow-hidden border border-[#E5E7EB] flex-shrink-0 shadow-inner">
                                {item.image_url ? (
                                    <img src={item.image_url} className="w-full h-full object-cover" alt={item.title} />
                                ) : (
                                    <Trophy className="text-[#71717A]/30 w-10 h-10" />
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-1">
                                    <h4 className="font-black text-base uppercase text-[#1A1A1A] truncate tracking-tighter italic">
                                        {item.title}
                                    </h4>
                                    <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${item.is_active ? 'text-[#16A34A] bg-[#16A34A]/10' : 'text-[#DC2626] bg-[#DC2626]/10'}`}>
                                        {item.is_active ? 'Activo' : 'Inactivo'}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-y-2 gap-x-4 mt-2">
                                    <div className="flex items-center gap-1.5">
                                        <Box size={12} className="text-[#F97316] shrink-0" />
                                        <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-tight">Stock: <span className="text-[#1A1A1A]">{item.stock}</span></span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Percent size={12} className="text-[#F97316] shrink-0" />
                                        <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-tight">Prob: <span className="text-[#1A1A1A]">{item.probability}%</span></span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <CalendarDays size={12} className="text-[#F97316] shrink-0" />
                                        <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-tight">Dura: <span className="text-[#1A1A1A]">{item.duration} días</span></span>
                                    </div>
                                </div>

                                {item.description && (
                                    <p className="text-[10px] text-[#6B7280] font-medium mt-2 line-clamp-1 italic">
                                        {item.description}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-2 w-full sm:w-auto border-t border-[#E5E7EB] sm:border-none pt-4 sm:pt-0 justify-end">
                            <button
                                onClick={() => onEdit(item)}
                                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#F3F4F6] text-[#F97316] border-none cursor-pointer hover:bg-[#FFF7ED] transition-all font-black text-[10px] uppercase tracking-widest shadow-sm active:scale-95"
                            >
                                <Edit3 size={14} className="text-[#F97316]" />
                                <span className="sm:hidden">Editar</span>
                            </button>
                            <button
                                onClick={() => setIdToDelete(item.id)}
                                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#F3F4F6] text-[#DC2626] border-none cursor-pointer hover:bg-red-50 transition-all font-black text-[10px] uppercase tracking-widest shadow-sm active:scale-95"
                            >
                                <Trash2 size={14} className="text-[#DC2626]" />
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