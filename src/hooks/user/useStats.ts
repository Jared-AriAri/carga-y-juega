import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export const useStats = () => {
    const [leaderboard, setLeaderboard] = useState<any[]>([]);

    const fetchLeaderboard = async () => {
        const { data } = await supabase
            .from('profiles')
            .select('full_name, user_rewards(count)')
            .limit(5);

        if (data) {
            const formatted = data.map(u => ({
                name: u.full_name,
                count: u.user_rewards[0].count
            })).sort((a, b) => b.count - a.count);
            setLeaderboard(formatted);
        }
    };

    useEffect(() => {
        fetchLeaderboard();
    }, []);

    return { leaderboard };
};