import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { supabase, getMyProfile } from '../lib/supabase';

interface AuthContextType {
    user: any;
    loading: boolean;
    signOut: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const isMountedRef = useRef(true);
    const requestIdRef = useRef(0);
    const initializedRef = useRef(false);

    const buildUser = async (session: any) => {
        if (!session?.user) return null;

        try {
            const profile = await getMyProfile();

            if (profile) {
                return {
                    ...session.user,
                    ...profile,
                    auth_user: session.user
                };
            }

            return session.user;
        } catch {
            return session.user;
        }
    };

    const applySession = async (session: any, showLoader = false) => {
        const currentRequestId = ++requestIdRef.current;

        if (showLoader && !initializedRef.current && isMountedRef.current) {
            setLoading(true);
        }

        const resolvedUser = await buildUser(session);

        if (!isMountedRef.current || currentRequestId !== requestIdRef.current) return;

        setUser(resolvedUser);
    };

    const refreshUser = async () => {
        const currentRequestId = ++requestIdRef.current;

        try {
            const {
                data: { session }
            } = await supabase.auth.getSession();

            const resolvedUser = await buildUser(session);

            if (!isMountedRef.current || currentRequestId !== requestIdRef.current) return;

            setUser(resolvedUser);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSignOut = async () => {
        const currentRequestId = ++requestIdRef.current;

        try {
            if (isMountedRef.current) {
                setLoading(true);
            }

            await supabase.auth.signOut();

            if (!isMountedRef.current || currentRequestId !== requestIdRef.current) return;

            setUser(null);
        } catch (error) {
            console.error(error);
        } finally {
            if (isMountedRef.current) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        isMountedRef.current = true;

        const initAuth = async () => {
            const currentRequestId = ++requestIdRef.current;

            try {
                setLoading(true);

                const {
                    data: { session },
                    error
                } = await supabase.auth.getSession();

                if (error) {
                    if (isMountedRef.current && currentRequestId === requestIdRef.current) {
                        setUser(null);
                    }
                    return;
                }

                const resolvedUser = await buildUser(session);

                if (!isMountedRef.current || currentRequestId !== requestIdRef.current) return;

                setUser(resolvedUser);
            } catch {
                if (isMountedRef.current && currentRequestId === requestIdRef.current) {
                    setUser(null);
                }
            } finally {
                if (isMountedRef.current && currentRequestId === requestIdRef.current) {
                    initializedRef.current = true;
                    setLoading(false);
                }
            }
        };

        const {
            data: { subscription }
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === 'INITIAL_SESSION') return;

            Promise.resolve().then(async () => {
                if (!isMountedRef.current) return;

                if (event === 'SIGNED_OUT') {
                    requestIdRef.current += 1;
                    setUser(null);
                    setLoading(false);
                    return;
                }

                if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
                    await applySession(session, !initializedRef.current);

                    if (isMountedRef.current && !initializedRef.current) {
                        initializedRef.current = true;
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
        <AuthContext.Provider value={{ user, loading, signOut: handleSignOut, refreshUser }}>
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