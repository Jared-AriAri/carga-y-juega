import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';

export const ResetPasswordPage = () => {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password.length < 6) {
            setError('LA CONTRASEÑA DEBE TENER AL MENOS 6 CARACTERES');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const { error } = await supabase.auth.updateUser({
                password: password
            });

            if (error) throw error;
            setSuccess(true);
            setTimeout(() => navigate('/'), 3000);
        } catch (err: any) {
            setError(err.message.toUpperCase());
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#006847] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-[440px] bg-white rounded-[3.5rem] p-10 sm:p-14 shadow-2xl text-center"
            >
                <div className="bg-white p-1.5 rounded-[2.2rem] shadow-xl inline-flex mb-8">
                    <img src="/images/logo.jpg" alt="Logo" className="w-20 h-20 rounded-[1.8rem] object-cover" />
                </div>

                {success ? (
                    <div className="space-y-6">
                        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase leading-none">
                            ¡CONTRASEÑA <br /><span className="text-[#006847]">ACTUALIZADA!</span>
                        </h2>
                        <p className="text-gray-400 font-bold text-xs">TE REDIRIGIREMOS AL INICIO EN UN MOMENTO...</p>
                    </div>
                ) : (
                    <>
                        <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase leading-[0.9] mb-8">
                            NUEVA <br /><span className="text-[#EE3D43]">CONTRASEÑA</span>
                        </h2>

                        <form onSubmit={handleUpdatePassword} className="space-y-4">
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="NUEVA CLAVE"
                                    className="w-full pl-14 pr-14 py-5 bg-gray-50 border-2 border-transparent focus:border-[#006847] rounded-[2rem] outline-none font-bold text-sm uppercase transition-all"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 bg-transparent border-none outline-none cursor-pointer"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                            {error && (
                                <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase border border-red-100 italic">
                                    {error}
                                </div>
                            )}

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={loading}
                                className="w-full py-5 bg-[#EE3D43] text-white rounded-[1.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-3 border-none outline-none cursor-pointer"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>GUARDAR CLAVE <ArrowRight size={20} /></>}
                            </motion.button>
                        </form>
                    </>
                )}
            </motion.div>
        </div>
    );
};