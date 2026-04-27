import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export const useAdminStats = () => {
    const [gameSessions, setGameSessions] = useState<any[]>([]);
    const [claims, setClaims] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchStatsData = async () => {
        try {
            setLoading(true);

            const [
                { data: sessions, error: sErr },
                { data: userRewards, error: rErr },
                { data: profiles, error: pErr },
                { data: rewards, error: rwErr },
                { data: games, error: gErr },
            ] = await Promise.all([
                supabase.from('game_sessions').select('*').order('created_at', { ascending: false }),
                supabase.from('user_rewards').select('*').order('created_at', { ascending: false }),
                supabase.from('profiles').select('id, full_name, email'),
                supabase.from('rewards_catalog').select('id, title'),
                supabase.from('games_catalog').select('id, name, slug'),
            ]);

            if (sErr) console.error('Sessions:', sErr);
            if (rErr) console.error('Rewards:', rErr);
            if (pErr) console.error('Profiles:', pErr);
            if (rwErr) console.error('RewardsCatalog:', rwErr);
            if (gErr) console.error('Games:', gErr);

            const profilesMap = Object.fromEntries((profiles || []).map(p => [p.id.toLowerCase(), p]));
            const rewardsMap = Object.fromEntries((rewards || []).map(r => [r.id.toLowerCase(), r]));
            const gamesMap = Object.fromEntries((games || []).map(g => [g.id.toLowerCase(), g]));

            console.log('games raw:', games);
            console.log('gamesMap:', gamesMap);
            console.log('session game_id:', sessions?.[0]?.game_id);
            console.log('match:', gamesMap[sessions?.[0]?.game_id?.toLowerCase()]);

            const enrichedSessions = (sessions || []).map(s => ({
                ...s,
                profiles: profilesMap[s.user_id?.toLowerCase()] || null,
                rewards_catalog: s.prize_id ? rewardsMap[s.prize_id?.toLowerCase()] || null : null,
                games_catalog: s.game_id ? gamesMap[s.game_id?.toLowerCase()] || null : null,
            }));

            const enrichedRewards = (userRewards || []).map(r => ({
                ...r,
                profiles: profilesMap[r.user_id?.toLowerCase()] || null,
                rewards_catalog: rewardsMap[r.reward_id?.toLowerCase()] || null,
            }));

            setGameSessions(enrichedSessions);
            setClaims(enrichedRewards);

        } catch (err) {
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatsData();
    }, []);

    return { gameSessions, claims, loading, refresh: fetchStatsData };
};