import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

export const useGames = () => {
    const { user, refreshUser } = useAuth();
    const [games, setGames] = useState<any[]>([]);
    const [prizesCount, setPrizesCount] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [gamesRes, rewardsRes] = await Promise.all([
                supabase
                    .from('games_catalog')
                    .select('*')
                    .eq('is_active', true),
                supabase
                    .from('rewards_catalog')
                    .select('stock')
                    .eq('is_active', true)
                    .gt('stock', 0)
            ]);

            if (gamesRes.error) throw gamesRes.error;
            if (rewardsRes.error) throw rewardsRes.error;

            setGames(gamesRes.data || []);

            const totalStock = rewardsRes.data?.reduce((acc, curr) => acc + (curr.stock || 0), 0) || 0;
            setPrizesCount(totalStock);

        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const playGame = async (gameId: string) => {
        if (!user) return { success: false, error: 'AUTH_REQUIRED' };

        try {
            const { data, error } = await supabase.rpc('process_game_play', {
                p_game_id: gameId,
                p_user_id: user.id
            });

            if (error) throw error;

            if (data && data.success) {
                await refreshUser();
                return {
                    success: true,
                    reward: data.reward
                };
            }

            return { success: false, error: 'NO_STOCK_OR_LUCK' };
        } catch (e: any) {
            console.error(e);
            return { success: false, error: e.message };
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return {
        games,
        prizesCount,
        loading,
        playGame,
        refetch: fetchData
    };
};