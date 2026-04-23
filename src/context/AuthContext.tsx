import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { supabase, getMyProfile } from '../lib/supabase';

interface AuthContextType {
    user: any;
    loading: boolean;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const isMountedRef = useRef(true);
    const requestIdRef = useRef(0);

    const resolveUser = async (session: any) => {
        const currentRequestId = ++requestIdRef.current;

        if (!session?.user) {
            if (isMountedRef.current) {
                setUser(null);
            }
            return;
        }

        try {
            const profile = await getMyProfile();

            if (!isMountedRef.current || currentRequestId !== requestIdRef.current) return;

            if (profile) {
                setUser(profile);
            } else {
                setUser(session.user);
            }
        } catch (error) {
            console.error('Error obteniendo perfil:', error);

            if (!isMountedRef.current || currentRequestId !== requestIdRef.current) return;

            setUser(session.user);
        }
    };

    const handleSignOut = async () => {
        try {
            setLoading(true);
            await supabase.auth.signOut();
            setUser(null);
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        } finally {
            if (isMountedRef.current) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        isMountedRef.current = true;

        const initAuth = async () => {
            try {
                setLoading(true);

                const {
                    data: { session },
                    error,
                } = await supabase.auth.getSession();

                if (error) {
                    console.error('Error obteniendo sesión inicial:', error);
                    if (isMountedRef.current) {
                        setUser(null);
                    }
                    return;
                }

                await resolveUser(session);
            } catch (error) {
                console.error('Error en auth inicial:', error);
                if (isMountedRef.current) {
                    setUser(null);
                }
            } finally {
                if (isMountedRef.current) {
                    setLoading(false);
                }
            }
        };

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            Promise.resolve().then(async () => {
                if (!isMountedRef.current) return;

                try {
                    setLoading(true);
                    await resolveUser(session);
                } catch (error) {
                    console.error('Error en cambio de estado auth:', error);
                    if (isMountedRef.current) {
                        setUser(session?.user ?? null);
                    }
                } finally {
                    if (isMountedRef.current) {
                        setLoading(false);
                    }
                }
            });
        });

        initAuth();

        return () => {
            isMountedRef.current = false;
            subscription.unsubscribe();
        };
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, signOut: handleSignOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};