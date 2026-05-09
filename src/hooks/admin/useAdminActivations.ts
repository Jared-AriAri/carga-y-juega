import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export const useAdminActivations = () => {
    const [activations, setActivations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchActivations = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('rewards_catalog')
                .select('*')
                .order('created_at', { ascending: false });
            if (error) throw error;
            setActivations(data || []);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const uploadImage = async (file: File) => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('rewards')
            .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('rewards').getPublicUrl(filePath);
        return data.publicUrl;
    };

    const saveActivation = async (reward: any, imageFile: File | null) => {
        try {
            let finalImageUrl = reward.image_url;

            if (imageFile) {
                finalImageUrl = await uploadImage(imageFile);
            }

            const payload = {
                title: reward.title,
                description: reward.description,
                image_url: finalImageUrl,
                stock: parseInt(reward.stock) || 0,
                probability: parseFloat(reward.probability) || 0,
                duration: parseInt(reward.duration) || 0,
                is_active: reward.is_active
            };

            const { error } = reward.id
                ? await supabase.from('rewards_catalog').update(payload).eq('id', reward.id)
                : await supabase.from('rewards_catalog').insert([payload]);

            if (error) throw error;

            await fetchActivations();
            return { success: true };
        } catch (e: any) {
            alert(e.message);
            return { success: false, error: e };
        }
    };

    const deleteActivation = async (id: string) => {
        try {
            const { error } = await supabase.from('rewards_catalog').delete().eq('id', id);
            if (error) throw error;
            setActivations(prev => prev.filter(item => item.id !== id));
            return { success: true };
        } catch (e) {
            return { success: false };
        }
    };

    useEffect(() => { fetchActivations(); }, []);

    return { activations, saveActivation, deleteActivation, loading };
};