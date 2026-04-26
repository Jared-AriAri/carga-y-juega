import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

export const useRewards = () => {
    const { user } = useAuth();
    const [rewards, setRewards] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchRewards = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('user_rewards')
                .select(`
                    id,
                    redeemed,
                    redeemed_at,
                    created_at,
                    expires_at,
                    code,
                    rewards_catalog!reward_id (
                        title,
                        description,
                        image_url,
                        duration
                    )
                `)
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (error) throw error;

            const enrichedRewards = (data || []).map(reward => {
                const now = new Date();
                const expiration = reward.expires_at ? new Date(reward.expires_at) : null;
                const isExpired = !reward.redeemed && expiration ? now > expiration : false;

                return {
                    ...reward,
                    isExpired,
                    daysLeft: expiration && !reward.redeemed
                        ? Math.max(0, Math.ceil((expiration.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)))
                        : 0
                };
            });

            setRewards(enrichedRewards);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRewards();
    }, [user]);

    return { rewards, loading, refetch: fetchRewards };
};