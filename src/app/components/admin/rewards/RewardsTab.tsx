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
                <h3 className="text-lg font-black uppercase text-gray-800">
                    Catálogo de Premios
                </h3>

                {!isFormOpen && (
                    <button
                        onClick={onCreateReward}
                        className="flex items-center justify-center gap-2 bg-[#006847] text-white px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase border-none cursor-pointer hover:bg-[#004d35] transition-all"
                    >
                        <Plus className="w-4 h-4" />
                        Nuevo Premio
                    </button>
                )}
            </div>

            {isFormOpen && (
                <RewardForm
                    key={editingReward?.id || 'create-reward'}
                    editingReward={editingReward}
                    onSave={handleSave}
                    onCancel={handleCancel}
                />
            )}

            {!isFormOpen && (
                <RewardList
                    activations={activations}
                    onEdit={onEditReward}
                    onDelete={deleteActivation}
                />
            )}
        </div>
    );
};