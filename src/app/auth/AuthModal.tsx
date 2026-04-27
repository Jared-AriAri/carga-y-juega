import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../lib/supabase';
import {
    X,
    Mail,
    Lock,
    User,
    ArrowRight,
    AlertCircle,
    CheckCircle2,
    Loader2,
    Phone
} from 'lucide-react';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type AuthMode = 'login' | 'register' | 'recovery';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
    const [mode, setMode] = useState<AuthMode>('login');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
    const [shake, setShake] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        fullName: '',
        phone: ''
    });

    useEffect(() => {
        if (!isOpen) {
            setTimeout(() => {
                setMode('login');
                setStatus(null);
                setErrors([]);
                setFormData({ email: '', password: '', fullName: '', phone: '' });
            }, 300);
        }
    }, [isOpen]);

    const triggerError = (msg: string, fields: string[] = []) => {
        setStatus({ type: 'error', msg });
        setErrors(fields);
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);
        setErrors([]);

        const missingFields = [];
        if (mode === 'register') {
            if (!formData.fullName) missingFields.push('fullName');
            if (formData.phone.length !== 10) {
                setLoading(false);
                triggerError('EL TELÉFONO DEBE TENER 10 DÍGITOS', ['phone']);
                return;
            }
        }
        if (!formData.email) missingFields.push('email');
        if (mode !== 'recovery' && !formData.password) missingFields.push('password');

        if (missingFields.length > 0) {
            setLoading(false);
            triggerError('COMPLETA LOS CAMPOS MARCADOS', missingFields);
            return;
        }

        try {
            if (mode === 'login') {
                const { error } = await supabase.auth.signInWithPassword({
                    email: formData.email,
                    password: formData.password,
                });
                if (error) throw error;
                onClose();
            } else if (mode === 'register') {
                const { data, error } = await supabase.auth.signUp({
                    email: formData.email,
                    password: formData.password,
                    options: {
                        data: {
                            full_name: formData.fullName,
                            phone: formData.phone
                        }
                    }
                });
                if (error) throw error;
                if (data.user) onClose();
            } else {
                const { error } = await supabase.auth.resetPasswordForEmail(formData.email);
                if (error) throw error;
                setStatus({ type: 'success', msg: 'ENLACE ENVIADO A TU CORREO' });
            }
        } catch (err: any) {
            triggerError(err.message.toUpperCase(), ['email', 'password']);
        } finally {
            setLoading(false);
        }
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/\D/g, '').slice(0, 10);
        setFormData({ ...formData, phone: val });
    };

    const inputClasses = (field: string) => `
        w-full pl-14 pr-6 py-5 rounded-[2rem] outline-none transition-all font-bold text-sm uppercase placeholder:text-gray-300 border-2
        ${errors.includes(field)
            ? 'bg-red-50 border-red-200 text-red-900 focus:border-red-400'
            : 'bg-gray-50 border-transparent focus:border-[#006847] focus:bg-white text-gray-900'}
    `;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#004d35]/60 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            x: shake ? [0, -10, 10, -10, 10, 0] : 0
                        }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        className="relative w-full max-w-[440px] bg-white rounded-[3.5rem] shadow-2xl overflow-hidden"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-8 right-8 p-2 rounded-full hover:bg-gray-100 transition-all z-10 group"
                        >
                            <X className="w-6 h-6 text-gray-400 group-hover:rotate-90 transition-transform" />
                        </button>

                        <div className="p-10 sm:p-14">
                            <div className="flex flex-col items-center mb-10">
                                <motion.div
                                    whileHover={{ rotate: 15, scale: 1.1 }}
                                    className="bg-white p-1.5 rounded-[2.2rem] shadow-2xl flex items-center justify-center mb-6"
                                >
                                    <img
                                        src="/images/logo.jpg"
                                        alt="Logo"
                                        className="w-20 h-20 rounded-[1.8rem] object-cover"
                                    />
                                </motion.div>

                                <div className="text-center">
                                    <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase leading-[0.9]">
                                        {mode === 'login' && <>HOLA <br /><span className="text-[#EE3D43]">DE NUEVO</span></>}
                                        {mode === 'register' && <>NUEVO <br /><span className="text-[#006847]">REGISTRO</span></>}
                                        {mode === 'recovery' && <>RECOBRAR <br /><span className="text-gray-400">CUENTA</span></>}
                                    </h2>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                                <AnimatePresence mode="popLayout">
                                    {mode === 'register' && (
                                        <>
                                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="relative group">
                                                <User className={`absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${errors.includes('fullName') ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[#006847]'}`} />
                                                <input
                                                    type="text"
                                                    placeholder="NOMBRE COMPLETO"
                                                    className={inputClasses('fullName')}
                                                    value={formData.fullName}
                                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                                />
                                            </motion.div>

                                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="relative group">
                                                <Phone className={`absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${errors.includes('phone') ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[#006847]'}`} />
                                                <input
                                                    type="tel"
                                                    maxLength={10}
                                                    placeholder="TELÉFONO (10 DÍGITOS)"
                                                    className={inputClasses('phone')}
                                                    value={formData.phone}
                                                    onChange={handlePhoneChange}
                                                />
                                                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[9px] font-black text-gray-300">
                                                    {formData.phone.length}/10
                                                </span>
                                            </motion.div>
                                        </>
                                    )}
                                </AnimatePresence>

                                <div className="relative group">
                                    <Mail className={`absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${errors.includes('email') ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[#006847]'}`} />
                                    <input
                                        type="email"
                                        placeholder="CORREO ELECTRÓNICO"
                                        className={inputClasses('email')}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                {mode !== 'recovery' && (
                                    <div className="relative group">
                                        <Lock className={`absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${errors.includes('password') ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[#006847]'}`} />
                                        <input
                                            type="password"
                                            placeholder="CONTRASEÑA"
                                            className={inputClasses('password')}
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        />
                                    </div>
                                )}

                                <AnimatePresence mode="wait">
                                    {status && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className={`flex items-center gap-3 p-5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-wider ${status.type === 'error' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                                }`}
                                        >
                                            {status.type === 'error' ? <AlertCircle className="w-5 h-5 flex-shrink-0" /> : <CheckCircle2 className="w-5 h-5 flex-shrink-0" />}
                                            <span className="leading-tight">{status.msg}</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-5 bg-[#006847] hover:bg-[#004d35] disabled:bg-gray-200 text-white rounded-[1.5rem] font-black text-sm uppercase tracking-[0.2em] transition-all shadow-2xl flex items-center justify-center gap-3 mt-4"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>{mode === 'login' ? 'ACCEDER' : mode === 'register' ? 'REGISTRARME' : 'ENVIAR'} <ArrowRight className="w-5 h-5" /></>}
                                </motion.button>
                            </form>

                            <div className="mt-10 flex flex-col gap-4 text-center">
                                {mode === 'login' ? (
                                    <>
                                        <button onClick={() => setMode('recovery')} className="text-[10px] font-black text-gray-300 hover:text-[#EE3D43] uppercase tracking-widest outline-none cursor-pointer border-none bg-transparent">¿OLVIDASTE TU CONTRASEÑA?</button>
                                        <button onClick={() => setMode('register')} className="text-xs font-black text-[#006847] uppercase tracking-widest group outline-none cursor-pointer border-none bg-transparent">
                                            ¿NO TIENES CUENTA? <span className="underline decoration-2 underline-offset-4 group-hover:text-[#EE3D43] transition-colors">REGÍSTRATE</span>
                                        </button>
                                    </>
                                ) : (
                                    <button onClick={() => setMode('login')} className="text-xs font-black text-gray-400 hover:text-[#006847] uppercase tracking-widest flex items-center justify-center gap-2 outline-none cursor-pointer border-none bg-transparent">
                                        <ArrowRight className="w-4 h-4 rotate-180" /> VOLVER AL LOGIN
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};