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

    const redeemReward = async (inputCode: string) => {
        try {
            const { data: reward, error: findError } = await supabase
                .from('user_rewards')
                .select(`
                    id, 
                    rewards_catalog!reward_id (title)
                `)
                .eq('code', inputCode)
                .eq('redeemed', false)
                .single();

            if (findError || !reward) {
                return { success: false, error: 'CÓDIGO INVÁLIDO O YA CANJEADO' };
            }

            const { error: updateError } = await supabase
                .from('user_rewards')
                .update({
                    redeemed: true,
                    redeemed_at: new Date().toISOString()
                })
                .eq('id', reward.id);

            if (updateError) throw updateError;

            await fetchData();

            return {
                success: true,
                prizeName: Array.isArray(reward.rewards_catalog)
                    ? reward.rewards_catalog[0]?.title
                    : (reward.rewards_catalog as any)?.title
            };

        } catch (error) {
            console.error(error);
            return { success: false, error: 'ERROR AL PROCESAR EL CANJE' };
        }
    };

    const toggleUserAdmin = async (id: string, newRole: string) => {
        const { error } = await supabase
            .from('profiles')
            .update({
                role: newRole,
                updated_at: new Date().toISOString()
            })
            .eq('id', id);

        if (!error) await fetchData();
        return { success: !error };
    };

    const deleteUser = async (id: string) => {
        const { error } = await supabase
            .from('profiles')
            .delete()
            .eq('id', id);

        if (!error) await fetchData();
        return { success: !error };
    };

    useEffect(() => {
        fetchData();
    }, []);

    return {
        users,
        activations,
        claims,
        loading,
        redeemReward,
        toggleUserAdmin,
        deleteUser,
        refetch: fetchData
    };
};