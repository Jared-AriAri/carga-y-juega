import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export const useRewards = () => {
    const { user } = useAuth();
    const [catalog, setCatalog] = useState<any[]>([]);
    const [myRewards, setMyRewards] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchCatalog = async () => {
        const { data } = await supabase
            .from('rewards_catalog')
            .select('*')
            .eq('is_active', true);
        if (data) setCatalog(data);
    };

    const fetchMyRewards = async () => {
        if (!user) return;
        const { data } = await supabase
            .from('user_rewards')
            .select(`
                *,
                rewards_catalog (title, description, image_url)
            `)
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });
        if (data) setMyRewards(data);
    };

    const claimPrize = async (rewardId: string) => {
        if (!user) return { error: 'Inicia sesión para ganar' };

        const { data, error } = await supabase
            .from('user_rewards')
            .insert([{ user_id: user.id, reward_id: rewardId }])
            .select();

        if (!error) fetchMyRewards();
        return { data, error };
    };

    useEffect(() => {
        fetchCatalog();
        if (user) fetchMyRewards();
        setLoading(false);
    }, [user]);

    return { catalog, myRewards, loading, claimPrize, refresh: fetchMyRewards };
};