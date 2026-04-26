import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export const useUsers = () => {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .order('full_name', { ascending: true });

            if (error) throw error;
            setUsers(data || []);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const toggleUserAdmin = async (userId: string, shouldBeAdmin: boolean) => {
        const newRole = shouldBeAdmin ? 'admin' : 'cliente';

        try {
            const { error } = await supabase
                .from('profiles')
                .update({ role: newRole })
                .eq('id', userId);

            if (error) throw error;
            setUsers(prev =>
                prev.map(u => (u.id === userId ? { ...u, role: newRole } : u))
            );
        } catch (err: any) {
            alert('Error al actualizar el rol: ' + err.message);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return { users, loading, error, toggleUserAdmin, refresh: fetchUsers };
};