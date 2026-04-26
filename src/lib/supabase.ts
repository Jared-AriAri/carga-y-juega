/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const getMyProfile = async () => {
    try {
        const { data: { user: authUser }, error: authError } = await supabase.auth.getUser();
        if (authError || !authUser) return null;

        const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', authUser.id)
            .single();

        return {
            id: authUser.id,
            email: profile?.email || authUser.email,
            created_at: authUser.created_at,
            full_name: profile?.full_name || authUser.user_metadata?.full_name || 'Socio',
            phone: profile?.phone || authUser.user_metadata?.phone || null,
            avatar_url: profile?.avatar_url || null,
            role: profile?.role || 'cliente',
            updated_at: profile?.updated_at || null
        };
    } catch (e) {
        return null;
    }
};

export const logoutAndClear = async () => {
    await supabase.auth.signOut();
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = '/';
};