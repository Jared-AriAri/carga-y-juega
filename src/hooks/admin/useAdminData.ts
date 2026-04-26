import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export const useAdminData = () => {
    const [users, setUsers] = useState<any[]>([]);
    const [activations, setActivations] = useState<any[]>([]);
    const [claims, setClaims] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [uRes, aRes, cRes] = await Promise.all([
                supabase.from('profiles').select('*').order('full_name', { ascending: true }),
                supabase.from('rewards_catalog').select('*').order('created_at', { ascending: false }),
                supabase.from('user_rewards').select(`
                    *,
                    profiles!user_id (full_name, email),
                    rewards_catalog!reward_id (title, image_url)
                `).order('created_at', { ascending: false })
            ]);

            setUsers(uRes.data || []);
            setActivations(aRes.data || []);
            setClaims(cRes.data || []);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const redeemReward = async (id: string) => {
        const { error } = await supabase
            .from('user_rewards')
            .update({ redeemed: true, redeemed_at: new Date().toISOString() })
            .eq('id', id);
        if (!error) fetchData();
        return { success: !error };
    };

    const toggleUserAdmin = async (id: string, isAdmin: boolean) => {
        const { error } = await supabase
            .from('profiles')
            .update({ role: isAdmin ? 'admin' : 'cliente' })
            .eq('id', id);
        if (!error) fetchData();
        return { success: !error };
    };

    useEffect(() => { fetchData(); }, []);

    return { users, activations, claims, loading, redeemReward, toggleUserAdmin, refetch: fetchData };
};