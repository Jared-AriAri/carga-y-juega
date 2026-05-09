import React from 'react';
import { Plus } from 'lucide-react';
import { RewardForm } from './RewardForm';
import { RewardList } from './RewardList';

export const RewardsTab = ({
    activations,
    saveActivation,
    deleteActivation,
    isFormOpen,
    setIsFormOpen,
    editingReward,
    onEditReward,
    onCreateReward
}: any) => {
    const handleSave = async (data: any, imageFile: File | null) => {
        const title = data.title || data.name || '';
        const image = data.image_url || data.image || '';

        const payload = {
            ...data,
            id: editingReward?.id || data.id,
            title,
            name: title,
            image_url: image,
            image,
            description: data.description || '',
            stock: Number(data.stock),
            probability: Number(data.probability),
            duration: Number(data.duration), // <--- CRITICAL: Debe ir aquí
            is_active: data.is_active ?? true
        };

        const res = await saveActivation(payload, imageFile);

        if (res?.success) {
            setIsFormOpen(false);
        }
    };

    const handleCancel = () => {
        setIsFormOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <h3 className="text-xl font-black uppercase text-[#1A1A1A] italic tracking-tighter">
                    Catálogo de Premios
                </h3>

                {!isFormOpen && (
                    <button
                        onClick={onCreateReward}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#F97316] to-[#C2410C] text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest border-none cursor-pointer hover:scale-105 shadow-lg shadow-orange-500/20 transition-all active:scale-95"
                    >
                        <Plus className="w-4 h-4" />
                        Nuevo Premio
                    </button>
                )}
            </div>

            {isFormOpen && (
                <div className="bg-white rounded-[2.5rem] border border-[#E5E7EB] p-1 shadow-sm">
                    <RewardForm
                        key={editingReward?.id || 'create-reward'}
                        editingReward={editingReward}
                        onSave={handleSave}
                        onCancel={handleCancel}
                    />
                </div>
            )}

            {!isFormOpen && (
                <div className="bg-transparent">
                    <RewardList
                        activations={activations}
                        onEdit={onEditReward}
                        onDelete={deleteActivation}
                    />
                </div>
            )}
        </div>
    );
};