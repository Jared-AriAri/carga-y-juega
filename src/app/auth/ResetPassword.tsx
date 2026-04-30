import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Eye, EyeOff, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';

export const ResetPasswordPage = () => {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fieldError, setFieldError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault();

        const cleanPassword = password.trim();

        if (!cleanPassword) {
            setFieldError('INGRESA TU NUEVA CONTRASEÑA');
            setError('COMPLETA EL CAMPO OBLIGATORIO');
            return;
        }

        if (cleanPassword.length < 6) {
            setFieldError('LA CONTRASEÑA DEBE TENER AL MENOS 6 CARACTERES');
            setError('REVISA LA CONTRASEÑA');
            return;
        }

        setLoading(true);
        setError(null);
        setFieldError(null);

        try {
            const { error } = await supabase.auth.updateUser({
                password: cleanPassword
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
        <div className="relative min-h-screen overflow-hidden bg-[#050505] flex items-center justify-center p-4 sm:p-6">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F97316]/25 blur-[100px] sm:h-[28rem] sm:w-[28rem]"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.08 }}
                    className="absolute -bottom-40 -left-12 h-80 w-80 rounded-full bg-[#EA580C]/20 blur-[110px] sm:h-[30rem] sm:w-[30rem]"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.85, ease: 'easeOut', delay: 0.12 }}
                    className="absolute -bottom-24 right-[-4rem] h-72 w-72 rounded-full bg-[#C2410C]/20 blur-[110px] sm:h-[24rem] sm:w-[24rem]"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%),linear-gradient(135deg,rgba(249,115,22,0.08),transparent_35%,rgba(255,255,255,0.04))]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-[460px] overflow-hidden rounded-[2.8rem] border border-white/15 bg-[#F8FAFC] shadow-[0_40px_120px_rgba(0,0,0,0.55)]"
            >
                <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(194,65,12,0.10),transparent_28%)]" />

                <div className="relative px-6 py-10 sm:px-12 sm:py-14 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.86, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.34, ease: 'easeOut' }}
                        className="mb-8 flex flex-col items-center"
                    >
                        <div className="relative mb-7 flex items-center justify-center">
                            <div className="absolute h-32 w-32 rounded-full bg-[#F97316]/20 blur-3xl sm:h-40 sm:w-40" />
                            <motion.img
                                whileHover={{ scale: 1.05, rotate: 2 }}
                                transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                                src="/images/logo.jpg"
                                alt="Logo"
                                className="relative z-10 h-24 w-24 object-contain drop-shadow-[0_22px_35px_rgba(249,115,22,0.28)] sm:h-28 sm:w-28"
                            />
                        </div>

                        <p className="mb-4 text-[10px] font-black uppercase tracking-[0.34em] text-[#F97316]">
                            Seguridad de acceso
                        </p>
                    </motion.div>

                    <AnimatePresence mode="wait">
                        {success ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96, y: -18 }}
                                transition={{ duration: 0.28, ease: 'easeOut' }}
                                className="space-y-6"
                            >
                                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                                    <div className="absolute inset-0 rounded-[2.2rem] bg-[#16A34A]/20 blur-2xl" />
                                    <div className="relative flex h-24 w-24 items-center justify-center rounded-[2.2rem] border border-[#BBF7D0] bg-gradient-to-br from-white via-[#F0FDF4] to-[#DCFCE7] shadow-[0_25px_70px_rgba(22,163,74,0.18)]">
                                        <CheckCircle2 className="h-11 w-11 text-[#16A34A] drop-shadow-[0_0_12px_rgba(22,163,74,0.28)]" />
                                    </div>
                                </div>

                                <h2 className="text-4xl font-black uppercase italic leading-[0.82] tracking-tighter text-[#111827] sm:text-5xl">
                                    ¡Contraseña <br />
                                    <span className="bg-gradient-to-r from-[#16A34A] via-[#15803D] to-[#166534] bg-clip-text text-transparent">
                                        actualizada!
                                    </span>
                                </h2>

                                <p className="mx-auto max-w-xs text-xs font-black uppercase leading-relaxed tracking-[0.12em] text-[#6B7280]">
                                    Te redirigiremos al inicio en un momento...
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -14 }}
                                transition={{ duration: 0.26, ease: 'easeOut' }}
                            >
                                <h2 className="mb-8 text-4xl font-black uppercase italic leading-[0.82] tracking-tighter text-[#111827] sm:text-5xl">
                                    Nueva <br />
                                    <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] bg-clip-text text-transparent">
                                        contraseña
                                    </span>
                                </h2>

                                <form onSubmit={handleUpdatePassword} className="space-y-4" noValidate>
                                    <div>
                                        <div className="relative group">
                                            <Lock className={`absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 transition-all duration-300 ${fieldError ? 'text-[#DC2626]' : 'text-[#9CA3AF] group-focus-within:text-[#F97316] group-focus-within:drop-shadow-[0_0_10px_rgba(249,115,22,0.45)]'}`} />
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="NUEVA CLAVE"
                                                className={`w-full rounded-[1.45rem] border py-5 pl-14 pr-14 text-[12px] font-black uppercase tracking-[0.12em] outline-none transition-all duration-300 placeholder:text-[#9CA3AF] ${fieldError ? 'border-[#DC2626] bg-[#FEF2F2] text-[#DC2626] shadow-[0_0_0_5px_rgba(220,38,38,0.08)]' : 'border-[#E5E7EB] bg-white/90 text-[#111827] shadow-[0_16px_35px_rgba(17,24,39,0.04)] focus:border-[#F97316] focus:bg-white focus:shadow-[0_0_0_5px_rgba(249,115,22,0.10),0_18px_40px_rgba(249,115,22,0.08)]'}`}
                                                value={password}
                                                onChange={(e) => {
                                                    setPassword(e.target.value);
                                                    setError(null);
                                                    setFieldError(null);
                                                }}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className={`absolute right-5 top-1/2 -translate-y-1/2 border-none bg-transparent outline-none transition-all duration-300 ${fieldError ? 'text-[#DC2626]' : 'text-[#9CA3AF] hover:text-[#F97316] hover:drop-shadow-[0_0_10px_rgba(249,115,22,0.4)]'}`}
                                            >
                                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                            </button>
                                        </div>

                                        <AnimatePresence>
                                            {fieldError && (
                                                <motion.p
                                                    initial={{ opacity: 0, y: -4 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -4 }}
                                                    className="ml-5 mt-2 text-left text-[10px] font-black uppercase leading-relaxed tracking-[0.12em] text-[#DC2626]"
                                                >
                                                    {fieldError}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    <AnimatePresence mode="wait">
                                        {error && (
                                            <motion.div
                                                key={error}
                                                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                                                transition={{ duration: 0.2 }}
                                                className="rounded-[1.4rem] border border-[#FCA5A5] bg-[#FEF2F2] p-5 text-[10px] font-black uppercase leading-tight tracking-[0.16em] text-[#DC2626]"
                                            >
                                                {error}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <motion.button
                                        whileHover={{ scale: loading ? 1 : 1.018 }}
                                        whileTap={{ scale: loading ? 1 : 0.975 }}
                                        type="submit"
                                        disabled={loading}
                                        className="group relative mt-5 flex w-full items-center justify-center gap-3 overflow-hidden rounded-full border-none bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] px-8 py-5 text-sm font-black uppercase italic tracking-[0.24em] text-white shadow-[0_22px_55px_rgba(249,115,22,0.32)] outline-none transition-all disabled:cursor-not-allowed disabled:from-gray-300 disabled:via-gray-400 disabled:to-gray-500 disabled:shadow-none"
                                    >
                                        <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />
                                        <span className="relative z-10 flex items-center justify-center gap-3">
                                            {loading ? (
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                            ) : (
                                                <>
                                                    GUARDAR CLAVE
                                                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                                                </>
                                            )}
                                        </span>
                                    </motion.button>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
};