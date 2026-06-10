import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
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
    Phone,
    Inbox,
    ChevronLeft,
    Eye,
    EyeOff,
    RefreshCw
} from 'lucide-react';

import PrivacyPage from '../components/legal/PrivacyPage';
import RulesPage from '../components/legal/RulesPage';
import TermsPage from '../components/legal/TermsPage';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type AuthMode = 'login' | 'register' | 'recovery' | 'verify' | 'recovery_sent' | 'privacy' | 'rules' | 'terms';

type FieldKey = 'email' | 'password' | 'confirmPassword' | 'fullName' | 'phone' | 'policies';

type FieldErrors = Partial<Record<FieldKey, string>>;

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
    const [mode, setMode] = useState<AuthMode>('login');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
    const [shake, setShake] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [acceptedPolicies, setAcceptedPolicies] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        fullName: '',
        phone: ''
    });

    const isLegalMode = ['privacy', 'rules', 'terms'].includes(mode);
    const isFinalMode = ['verify', 'recovery_sent'].includes(mode);

    useEffect(() => {
        if (!isOpen) {
            setTimeout(() => {
                setMode('login');
                setStatus(null);
                setErrors([]);
                setFieldErrors({});
                setAcceptedPolicies(false);
                setShowPassword(false);
                setFormData({ email: '', password: '', confirmPassword: '', fullName: '', phone: '' });
            }, 300);
            document.body.style.overflow = 'unset';
        } else {
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const cleanFieldError = (field: FieldKey) => {
        setErrors(prev => prev.filter(item => item !== field));
        setFieldErrors(prev => {
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const updateFormField = (field: FieldKey, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        cleanFieldError(field);
        setStatus(null);
    };

    const triggerError = (msg: string, fields: FieldKey[] = [], nextFieldErrors: FieldErrors = {}) => {
        setStatus({ type: 'error', msg });
        setErrors(fields);
        setFieldErrors(nextFieldErrors);
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    const validateForm = () => {
        const nextErrors: FieldErrors = {};
        const errorFields: FieldKey[] = [];

        const email = formData.email.trim();
        const password = formData.password.trim();
        const confirmPassword = formData.confirmPassword.trim();
        const fullName = formData.fullName.trim();
        const phone = formData.phone.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (mode === 'register') {
            if (!fullName) {
                nextErrors.fullName = 'Ingresa tu nombre completo.';
                errorFields.push('fullName');
            }

            if (!phone) {
                nextErrors.phone = 'Ingresa tu teléfono.';
                errorFields.push('phone');
            } else if (phone.length !== 10) {
                nextErrors.phone = 'El teléfono debe tener exactamente 10 dígitos.';
                errorFields.push('phone');
            }

            if (!acceptedPolicies) {
                nextErrors.policies = 'Debes aceptar reglas, términos y privacidad.';
                errorFields.push('policies');
            }

            if (password !== confirmPassword) {
                nextErrors.confirmPassword = 'Las contraseñas no coinciden.';
                errorFields.push('confirmPassword');
            }
        }

        if (!email) {
            nextErrors.email = 'Ingresa tu correo electrónico.';
            errorFields.push('email');
        } else if (!emailRegex.test(email)) {
            nextErrors.email = 'Ingresa un correo electrónico válido.';
            errorFields.push('email');
        }

        if ((mode === 'login' || mode === 'register') && !password) {
            nextErrors.password = 'Ingresa tu contraseña.';
            errorFields.push('password');
        }

        if (mode === 'register' && password && password.length < 6) {
            nextErrors.password = 'La contraseña debe tener al menos 6 caracteres.';
            if (!errorFields.includes('password')) errorFields.push('password');
        }

        if (errorFields.length > 0) {
            const msg = errorFields.length === 1
                ? 'REVISA EL CAMPO MARCADO'
                : 'COMPLETA LOS CAMPOS OBLIGATORIOS';

            triggerError(msg, errorFields, nextErrors);
            return false;
        }

        setErrors([]);
        setFieldErrors({});
        setStatus(null);
        return true;
    };

    const handleResend = async () => {
        setResendLoading(true);
        setStatus(null);
        const email = formData.email.trim().toLowerCase();

        try {
            if (mode === 'verify') {
                const { error } = await supabase.auth.resend({
                    type: 'signup',
                    email
                });
                if (error) throw error;
            } else {
                const { error } = await supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: `${window.location.origin}/reset-password`
                });
                if (error) throw error;
            }
            setStatus({ type: 'success', msg: 'CORREO REENVIADO EXITOSAMENTE' });
        } catch (err: any) {
            setStatus({ type: 'error', msg: 'ERROR AL REENVIAR. INTENTA DE NUEVO.' });
        } finally {
            setResendLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        setStatus(null);

        const email = formData.email.trim().toLowerCase();
        const password = formData.password.trim();
        const fullName = formData.fullName.trim();
        const phone = formData.phone.trim();

        try {
            if (mode === 'login') {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password
                });

                if (error) {
                    const errStr = error.message.toLowerCase();
                    if (errStr.includes('confirmed') || errStr.includes('confirmation') || errStr.includes('validate')) {
                        setMode('verify');
                        setStatus({ type: 'error', msg: 'TU CUENTA REQUIERE VALIDACIÓN. REENVÍA EL CORREO.' });
                        setLoading(false);
                        return;
                    }
                    throw error;
                }
                onClose();
            } else if (mode === 'register') {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                            phone
                        }
                    }
                });

                if (error) {
                    const errStr = error.message.toLowerCase();
                    if (errStr.includes('already registered') || errStr.includes('exists')) {
                        setMode('verify');
                        setStatus({ type: 'error', msg: 'REGISTRO PREVIO DETECTADO. VERIFICA TU BANDEJA.' });
                        setLoading(false);
                        return;
                    }
                    throw error;
                }
                setMode('verify');
            } else if (mode === 'recovery') {
                const { error } = await supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: `${window.location.origin}/reset-password`
                });

                if (error) throw error;
                setMode('recovery_sent');
            }
        } catch (err: any) {
            const message = err?.message ? err.message.toUpperCase() : 'OCURRIÓ UN ERROR. INTENTA DE NUEVO.';
            triggerError(message, mode === 'recovery' ? ['email'] : ['email', 'password'], {});
        } finally {
            setLoading(false);
        }
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/\D/g, '').slice(0, 10);
        updateFormField('phone', val);
    };

    const handleModeChange = (nextMode: AuthMode) => {
        setMode(nextMode);
        setStatus(null);
        setErrors([]);
        setFieldErrors({});
        setShowPassword(false);
    };

    const inputClasses = (field: FieldKey) => `
        w-full pl-14 pr-14 py-5 rounded-[1.45rem] outline-none transition-all duration-300
        font-black text-[12px] uppercase tracking-[0.12em] placeholder:text-[#9CA3AF]
        border
        ${errors.includes(field)
            ? 'bg-[#FEF2F2] border-[#DC2626] text-[#DC2626] shadow-[0_0_0_5px_rgba(220,38,38,0.08)]'
            : 'bg-white/90 border-[#E5E7EB] text-[#111827] shadow-[0_16px_35px_rgba(17,24,39,0.04)] focus:border-[#F97316] focus:bg-white focus:shadow-[0_0_0_5px_rgba(249,115,22,0.10),0_18px_40px_rgba(249,115,22,0.08)]'}
    `;

    const iconClasses = (field: FieldKey) => `
        absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 transition-all duration-300
        ${errors.includes(field)
            ? 'text-[#DC2626]'
            : 'text-[#9CA3AF] group-focus-within:text-[#F97316] group-focus-within:drop-shadow-[0_0_10px_rgba(249,115,22,0.45)]'}
    `;

    const fieldMessage = (field: FieldKey) => {
        if (!fieldErrors[field]) return null;

        return (
            <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="ml-5 mt-2 text-[10px] font-black uppercase leading-relaxed tracking-[0.12em] text-[#DC2626]"
            >
                {fieldErrors[field]}
            </motion.p>
        );
    };

    const renderLegalView = (Component: React.FC<any>) => (
        <motion.div
            key={mode}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="flex h-full min-h-0 flex-col"
        >
            <div className="shrink-0 pb-5 pr-14">
                <button
                    onClick={() => handleModeChange('register')}
                    className="group inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#EA580C] shadow-[0_12px_30px_rgba(249,115,22,0.10)] transition-all hover:-translate-x-1 hover:border-[#F97316] hover:bg-white"
                >
                    <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                    Volver al registro
                </button>
            </div>

            <div className="min-h-0 flex-1 overflow-hidden rounded-[2rem] border border-[#E5E7EB] bg-white shadow-[0_20px_55px_rgba(17,24,39,0.08)]">
                <div className="h-full overflow-y-auto px-5 py-5 sm:px-6 sm:py-6 custom-scrollbar">
                    <Component isModal={true} />
                </div>
            </div>

            <div className="shrink-0 pt-5">
                <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                        setAcceptedPolicies(true);
                        cleanFieldError('policies');
                        handleModeChange('register');
                    }}
                    className="w-full rounded-full border border-[#1A1A1A] bg-[#1A1A1A] px-8 py-5 text-xs font-black uppercase tracking-[0.22em] text-white shadow-[0_22px_55px_rgba(26,26,26,0.24)] transition-all hover:bg-black"
                >
                    Entendido y aceptar
                </motion.button>
            </div>
        </motion.div>
    );

    const renderContent = () => {
        if (mode === 'privacy') return renderLegalView(PrivacyPage);
        if (mode === 'rules') return renderLegalView(RulesPage);
        if (mode === 'terms') return renderLegalView(TermsPage);

        if (mode === 'verify' || mode === 'recovery_sent') {
            return (
                <motion.div
                    key={mode}
                    initial={{ opacity: 0, scale: 0.96, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -16 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="flex flex-col items-center text-center py-8"
                >
                    <motion.div
                        initial={{ rotate: -8 }}
                        animate={{ rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 130, damping: 12 }}
                        className="relative mb-8"
                    >
                        <div className="absolute inset-0 rounded-[2.4rem] bg-[#F97316]/25 blur-2xl" />
                        <div className="relative flex h-24 w-24 items-center justify-center rounded-[2.2rem] border border-[#FED7AA] bg-gradient-to-br from-white via-[#FFF7ED] to-[#FFEDD5] shadow-[0_25px_70px_rgba(249,115,22,0.22)]">
                            <Inbox className="h-11 w-11 text-[#F97316] drop-shadow-[0_0_12px_rgba(249,115,22,0.35)]" />
                        </div>
                    </motion.div>

                    <h2 className="mb-5 text-4xl font-black uppercase italic leading-[0.82] tracking-tighter text-[#111827] sm:text-5xl">
                        Revisa tu <br />
                        <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] bg-clip-text text-transparent">
                            correo
                        </span>
                    </h2>

                    <div className="space-y-4 max-w-xs px-3">
                        <p className="text-xs font-black uppercase leading-relaxed tracking-[0.12em] text-[#6B7280]">
                            Hemos enviado un enlace a:
                            <span className="mt-2 block break-all text-base font-black italic tracking-tight text-[#111827]">
                                {formData.email.trim().toLowerCase()}
                            </span>
                        </p>

                        <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4 text-[10px] font-black uppercase tracking-wider text-amber-800 leading-normal">
                            ⚠️ Revisa tu carpeta de Spam o Correo no deseado si no lo ves en unos minutos.
                        </div>

                        <AnimatePresence>
                            {status && (
                                <motion.div
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`text-[10px] font-black uppercase p-3 rounded-xl border ${status.type === 'success' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'}`}
                                >
                                    {status.msg}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex flex-col gap-3 pt-4">
                            <button
                                onClick={handleResend}
                                disabled={resendLoading}
                                className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316] hover:text-[#EA580C] transition-colors disabled:opacity-50"
                            >
                                {resendLoading ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
                                Reenviar correo
                            </button>

                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={onClose}
                                className="rounded-full bg-[#1A1A1A] px-12 py-5 text-xs font-black uppercase tracking-[0.24em] text-white shadow-[0_24px_60px_rgba(26,26,26,0.28)] transition-all hover:bg-black"
                            >
                                Entendido
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            );
        }

        return (
            <motion.form
                key={mode}
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.26, ease: 'easeOut' }}
                className="space-y-4"
            >
                <AnimatePresence mode="popLayout">
                    {mode === 'register' && (
                        <>
                            <motion.div
                                key="name"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.22 }}
                            >
                                <div className="relative group">
                                    <User className={iconClasses('fullName')} />
                                    <input
                                        type="text"
                                        placeholder="NOMBRE COMPLETO"
                                        className={inputClasses('fullName')}
                                        value={formData.fullName}
                                        onChange={(e) => updateFormField('fullName', e.target.value)}
                                    />
                                </div>
                                <AnimatePresence>{fieldMessage('fullName')}</AnimatePresence>
                            </motion.div>

                            <motion.div
                                key="phone"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.22 }}
                            >
                                <div className="relative group">
                                    <Phone className={iconClasses('phone')} />
                                    <input
                                        type="tel"
                                        maxLength={10}
                                        placeholder="TELÉFONO"
                                        className={inputClasses('phone')}
                                        value={formData.phone}
                                        onChange={handlePhoneChange}
                                    />
                                    <span className={`absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black tracking-widest ${errors.includes('phone') ? 'text-[#DC2626]' : 'text-[#CBD5E1]'}`}>
                                        {formData.phone.length}/10
                                    </span>
                                </div>
                                <AnimatePresence>{fieldMessage('phone')}</AnimatePresence>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>

                <div>
                    <div className="relative group">
                        <Mail className={iconClasses('email')} />
                        <input
                            type="email"
                            placeholder="EMAIL"
                            className={inputClasses('email')}
                            value={formData.email}
                            onChange={(e) => updateFormField('email', e.target.value)}
                        />
                    </div>
                    <AnimatePresence>{fieldMessage('email')}</AnimatePresence>
                </div>

                {(mode === 'login' || mode === 'register') && (
                    <div className="space-y-4">
                        <div>
                            <div className="relative group">
                                <Lock className={iconClasses('password')} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="CONTRASEÑA"
                                    className={inputClasses('password')}
                                    value={formData.password}
                                    onChange={(e) => updateFormField('password', e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#F97316] transition-colors p-1"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <AnimatePresence>{fieldMessage('password')}</AnimatePresence>
                        </div>

                        {mode === 'register' && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                            >
                                <div className="relative group">
                                    <Lock className={iconClasses('confirmPassword')} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="CONFIRMAR CONTRASEÑA"
                                        className={inputClasses('confirmPassword')}
                                        value={formData.confirmPassword}
                                        onChange={(e) => updateFormField('confirmPassword', e.target.value)}
                                    />
                                </div>
                                <AnimatePresence>{fieldMessage('confirmPassword')}</AnimatePresence>
                            </motion.div>
                        )}
                    </div>
                )}

                {mode === 'register' && (
                    <div>
                        <motion.div
                            animate={{
                                scale: errors.includes('policies') ? 1.02 : 1
                            }}
                            className={`flex items-start gap-3 rounded-[1.5rem] border px-4 py-4 transition-all ${errors.includes('policies')
                                ? 'border-[#FCA5A5] bg-[#FEF2F2]'
                                : 'border-[#E5E7EB] bg-white/70'
                                }`}
                        >
                            <div className="relative flex h-5 items-center">
                                <input
                                    id="policies"
                                    type="checkbox"
                                    checked={acceptedPolicies}
                                    onChange={(e) => {
                                        setAcceptedPolicies(e.target.checked);
                                        if (e.target.checked) cleanFieldError('policies');
                                        setStatus(null);
                                    }}
                                    className="h-5 w-5 cursor-pointer rounded border-[#E5E7EB] accent-[#F97316] focus:ring-[#F97316]"
                                />
                            </div>

                            <label
                                htmlFor="policies"
                                className={`cursor-pointer text-[10px] font-black uppercase leading-relaxed tracking-[0.08em] ${errors.includes('policies') ? 'text-[#DC2626]' : 'text-[#6B7280]'
                                    }`}
                            >
                                Acepto las{' '}
                                <button
                                    type="button"
                                    onClick={() => handleModeChange('rules')}
                                    className="border-none bg-transparent p-0 font-black text-[#111827] underline decoration-[#F97316] decoration-2 underline-offset-4 transition-colors hover:text-[#F97316]"
                                >
                                    reglas
                                </button>
                                ,{' '}
                                <button
                                    type="button"
                                    onClick={() => handleModeChange('terms')}
                                    className="border-none bg-transparent p-0 font-black text-[#111827] underline decoration-[#F97316] decoration-2 underline-offset-4 transition-colors hover:text-[#F97316]"
                                >
                                    términos
                                </button>
                                {' '}y{' '}
                                <button
                                    type="button"
                                    onClick={() => handleModeChange('privacy')}
                                    className="border-none bg-transparent p-0 font-black text-[#111827] underline decoration-[#F97316] decoration-2 underline-offset-4 transition-colors hover:text-[#F97316]"
                                >
                                    privacidad
                                </button>
                            </label>
                        </motion.div>
                        <AnimatePresence>{fieldMessage('policies')}</AnimatePresence>
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {status && (
                        <motion.div
                            key={status.msg}
                            initial={{ opacity: 0, scale: 0.96, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className={`flex items-center gap-3 rounded-[1.4rem] border p-5 text-[10px] font-black uppercase leading-tight tracking-[0.16em] ${status.type === 'error'
                                ? 'border-[#FCA5A5] bg-[#FEF2F2] text-[#DC2626]'
                                : 'border-[#BBF7D0] bg-[#F0FDF4] text-[#16A34A]'
                                }`}
                        >
                            {status.type === 'error' ? (
                                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                            ) : (
                                <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                            )}
                            <span>{status.msg}</span>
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
                                {mode === 'login' ? 'ACCEDER' : mode === 'register' ? 'REGISTRARME' : 'RESTABLECER'}
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </>
                        )}
                    </span>
                </motion.button>
            </motion.form>
        );
    };

    const modalContent = (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden p-0 sm:p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#050505]/95 backdrop-blur-2xl"
                    />

                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#F97316]/25 blur-[90px] sm:h-96 sm:w-96"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
                            className="absolute -bottom-32 right-[-80px] h-72 w-72 rounded-full bg-[#C2410C]/25 blur-[100px] sm:h-96 sm:w-96"
                        />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.10),transparent_35%),linear-gradient(135deg,rgba(249,115,22,0.08),transparent_35%,rgba(255,255,255,0.04))]" />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 44 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            x: shake ? [0, -10, 10, -10, 10, 0] : 0
                        }}
                        exit={{ opacity: 0, scale: 0.92, y: 44 }}
                        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                        className={`relative flex h-[100dvh] w-full flex-col overflow-hidden border border-white/20 bg-[#F8FAFC] shadow-[0_45px_140px_rgba(0,0,0,0.65)] sm:h-auto sm:max-h-[95vh] sm:rounded-[3rem] ${isLegalMode ? 'sm:h-[88vh] sm:max-w-[560px]' : 'sm:max-w-[470px]'
                            }`}
                    >
                        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C]" />
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(194,65,12,0.10),transparent_30%)]" />

                        <button
                            onClick={onClose}
                            className="absolute right-5 top-6 z-[100] rounded-full border border-[#E5E7EB] bg-white/85 p-3 text-[#111827] shadow-[0_14px_35px_rgba(17,24,39,0.08)] backdrop-blur-xl transition-all hover:border-[#F97316] hover:bg-[#F97316] hover:text-white hover:shadow-[0_16px_40px_rgba(249,115,22,0.28)] sm:right-8 sm:top-8"
                        >
                            <X className="h-5 w-5 transition-transform duration-300 hover:rotate-90" />
                        </button>

                        <div className="relative z-10 flex-1 overflow-y-auto custom-scrollbar">
                            <div className={`${isLegalMode ? 'flex h-full min-h-0 flex-col px-6 py-8 sm:px-10 sm:py-10' : 'px-6 py-12 sm:px-12 sm:py-14'}`}>
                                {!isLegalMode && (
                                    <div className="mb-10 flex flex-col items-center">
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.86, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            transition={{ duration: 0.34, ease: 'easeOut' }}
                                            className="relative mb-7 flex items-center justify-center"
                                        >
                                            <div className="absolute h-32 w-32 rounded-full bg-[#F97316]/20 blur-3xl sm:h-40 sm:w-40" />
                                            <motion.img
                                                whileHover={{ scale: 1.05, rotate: 2 }}
                                                transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                                                src="/images/logo.jpg"
                                                alt="Logo"
                                                className="relative z-10 h-24 w-24 object-contain drop-shadow-[0_22px_35px_rgba(249,115,22,0.28)] sm:h-32 sm:w-32"
                                            />
                                        </motion.div>

                                        <div className="text-center">
                                            <p className="mb-4 text-[10px] font-black uppercase tracking-[0.34em] text-[#F97316]">
                                                Experiencia exclusiva
                                            </p>

                                            <h2 className="text-4xl font-black uppercase italic leading-[0.82] tracking-tighter text-[#111827] sm:text-5xl">
                                                {mode === 'login' && (
                                                    <>
                                                        Hola <br />
                                                        <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] bg-clip-text text-transparent">
                                                            de nuevo
                                                        </span>
                                                    </>
                                                )}

                                                {mode === 'register' && (
                                                    <>
                                                        Nuevo <br />
                                                        <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] bg-clip-text text-transparent">
                                                            registro
                                                        </span>
                                                    </>
                                                )}

                                                {mode === 'recovery' && (
                                                    <>
                                                        Recuperar <br />
                                                        <span className="text-[#9CA3AF]">
                                                            acceso
                                                        </span>
                                                    </>
                                                )}

                                                {(mode === 'verify' || mode === 'recovery_sent') && (
                                                    <>
                                                        Revisa tu <br />
                                                        <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] bg-clip-text text-transparent">
                                                            bandeja
                                                        </span>
                                                    </>
                                                )}
                                            </h2>
                                        </div>
                                    </div>
                                )}

                                <AnimatePresence mode="wait">
                                    {renderContent()}
                                </AnimatePresence>

                                {!isLegalMode && !isFinalMode && (
                                    <div className="mt-11 flex flex-col gap-5 text-center">
                                        {mode === 'login' && (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => handleModeChange('recovery')}
                                                    className="border-none bg-transparent text-[10px] font-black uppercase tracking-[0.22em] text-[#6B7280] outline-none transition-colors hover:text-[#DC2626]"
                                                >
                                                    ¿Olvidaste tu contraseña?
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => handleModeChange('register')}
                                                    className="group border-none bg-transparent text-xs font-black uppercase tracking-[0.18em] text-[#111827] outline-none"
                                                >
                                                    ¿Sin cuenta?{' '}
                                                    <span className="text-[#F97316] underline decoration-2 underline-offset-4 transition-colors group-hover:text-[#EA580C]">
                                                        Regístrate
                                                    </span>
                                                </button>
                                            </>
                                        )}

                                        {(mode === 'register' || mode === 'recovery') && (
                                            <button
                                                type="button"
                                                onClick={() => handleModeChange('login')}
                                                className="flex items-center justify-center gap-2 border-none bg-transparent text-xs font-black uppercase tracking-[0.18em] text-[#6B7280] outline-none transition-colors hover:text-[#111827]"
                                            >
                                                <ArrowRight className="h-4 w-4 rotate-180" />
                                                Volver al login
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );

    return createPortal(modalContent, document.body);
};