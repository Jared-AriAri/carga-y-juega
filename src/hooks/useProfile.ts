import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export const useProfile = () => {
    const { user } = useAuth();
    const [updating, setUpdating] = useState(false);

    const updateProfile = async (updates: { full_name?: string, avatar_url?: string }) => {
        if (!user) return;
        setUpdating(true);

        const { error } = await supabase
            .from('profiles')
            .update(updates)
            .eq('id', user.id);

        setUpdating(false);
        return { error };
    };

    return { updateProfile, updating };
};