import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, User, Mail, Shield, Camera, Loader2,
    CheckCircle2, Save, Trash2, Calendar, UploadCloud, Phone
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { useProfile } from '../../../hooks/user/useProfile';

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
    const { user } = useAuth();
    const { updateProfile, uploadAvatar, removeAvatar, loading } = useProfile();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setFullName(user?.full_name || '');
            setPhone(user?.phone || '');
            setStatus(null);
        }
    }, [isOpen, user]);

    const joinDate = user?.created_at
        ? new Date(user.created_at).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })
        : '---';

    const handleFile = async (file: File) => {
        if (!file.type.startsWith('image/')) {
            setStatus({ type: 'error', msg: 'EL ARCHIVO DEBE SER UNA IMAGEN' });
            return;
        }

        const result = await uploadAvatar(file);

        if (result.success) setStatus({ type: 'success', msg: 'FOTO ACTUALIZADA' });
        else setStatus({ type: 'error', msg: 'ERROR AL SUBIR' });
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];

        if (file) handleFile(file);
    };

    const handleRemovePhoto = async () => {
        const result = await removeAvatar();

        if (result.success) setStatus({ type: 'success', msg: 'FOTO ELIMINADA' });
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/\D/g, '').slice(0, 10);
        setPhone(val);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();

        if (phone.length > 0 && phone.length !== 10) {
            setStatus({ type: 'error', msg: 'EL TELÉFONO DEBE TENER 10 DÍGITOS' });
            return;
        }

        const result = await updateProfile({ full_name: fullName, phone: phone });

        if (result.success) {
            setStatus({ type: 'success', msg: 'PERFIL ACTUALIZADO' });
            setTimeout(onClose, 1500);
        } else {
            setStatus({ type: 'error', msg: 'ERROR AL GUARDAR' });
        }
    };

    const inputBaseClass = `
        w-full rounded-[1.45rem] border border-[#E5E7EB] bg-white/90 py-5 pl-16 pr-8
        text-sm font-black text-[#111827] outline-none transition-all duration-300
        shadow-[0_16px_35px_rgba(17,24,39,0.04)]
        focus:border-[#F97316] focus:bg-white
        focus:shadow-[0_0_0_5px_rgba(249,115,22,0.10),0_18px_40px_rgba(249,115,22,0.08)]
    `;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center overflow-hidden p-0 sm:p-4">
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
                        initial={{ opacity: 0, scale: 0.92, y: 44 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 44 }}
                        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                        className="relative flex h-[100dvh] w-full flex-col overflow-hidden border border-white/20 bg-[#F8FAFC] shadow-[0_45px_140px_rgba(0,0,0,0.65)] sm:h-auto sm:max-h-[95vh] sm:max-w-[540px] sm:rounded-[3rem]"
                    >
                        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C]" />
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(194,65,12,0.10),transparent_28%)]" />

                        <motion.button
                            whileHover={{ rotate: 90, scale: 1.08 }}
                            whileTap={{ scale: 0.92 }}
                            transition={{ duration: 0.12, ease: 'easeOut' }}
                            onClick={onClose}
                            className="absolute right-5 top-6 z-[100] rounded-full border border-[#E5E7EB] bg-white/90 p-3 text-[#111827] shadow-[0_10px_26px_rgba(17,24,39,0.08)] backdrop-blur-xl transition-colors duration-150 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white sm:right-8 sm:top-8"
                        >
                            <X className="h-5 w-5" />
                        </motion.button>

                        <div className="relative z-10 flex-1 overflow-y-auto custom-scrollbar">
                            <div className="px-6 py-10 sm:px-12 sm:py-14">
                                <motion.div
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.34, ease: 'easeOut' }}
                                    className="mx-auto mb-9 max-w-[360px] px-10 text-center sm:px-12"
                                >
                                    <p className="mb-4 text-[10px] font-black uppercase tracking-[0.34em] text-[#F97316]">
                                        Consola de usuario
                                    </p>

                                    <h2 className="text-4xl font-black uppercase italic leading-[0.82] tracking-tighter text-[#111827] sm:text-5xl">
                                        Mi <br />
                                        <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] bg-clip-text text-transparent">
                                            cuenta
                                        </span>
                                    </h2>

                                    <div className="mt-5 flex items-center justify-center gap-2">
                                        <Calendar className="h-3.5 w-3.5 text-[#F97316] drop-shadow-[0_0_8px_rgba(249,115,22,0.35)]" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#6B7280]">
                                            Miembro desde {joinDate}
                                        </span>
                                    </div>
                                </motion.div>

                                <div className="mb-10 flex flex-col items-center">
                                    <motion.div
                                        onDragOver={(e) => {
                                            e.preventDefault();
                                            setIsDragging(true);
                                        }}
                                        onDragLeave={() => setIsDragging(false)}
                                        onDrop={onDrop}
                                        animate={{ scale: isDragging ? 1.045 : 1 }}
                                        transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                                        className="relative mx-auto"
                                    >
                                        <div className="absolute inset-0 rounded-[3.5rem] bg-[#F97316]/25 blur-3xl" />

                                        <div
                                            className={`relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-[3.2rem] border transition-all duration-300 shadow-[0_28px_80px_rgba(17,24,39,0.14)] ${isDragging
                                                ? 'border-[#F97316] bg-[#FFF7ED] shadow-[0_0_0_8px_rgba(249,115,22,0.12),0_28px_80px_rgba(249,115,22,0.22)]'
                                                : 'border-[#FED7AA] bg-white'
                                                }`}
                                        >
                                            {user?.avatar_url ? (
                                                <img src={user.avatar_url} className="h-full w-full object-cover" alt="avatar" />
                                            ) : (
                                                <User className="h-16 w-16 text-[#CBD5E1]" />
                                            )}

                                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10" />

                                            <AnimatePresence>
                                                {isDragging && (
                                                    <motion.div
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                        className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#F97316]/95 via-[#EA580C]/95 to-[#C2410C]/95 p-4 text-center text-white"
                                                    >
                                                        <UploadCloud className="mb-2 h-9 w-9 animate-bounce drop-shadow-[0_0_12px_rgba(255,255,255,0.35)]" />
                                                        <span className="text-[9px] font-black uppercase tracking-[0.18em]">
                                                            Suelta la imagen
                                                        </span>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                                            accept="image/*"
                                            className="hidden"
                                        />

                                        <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3">
                                            {user?.avatar_url && (
                                                <motion.button
                                                    whileHover={{ scale: 1.1, y: -2 }}
                                                    whileTap={{ scale: 0.92 }}
                                                    onClick={handleRemovePhoto}
                                                    className="group rounded-2xl border border-red-400/40 bg-[#DC2626] p-3 text-white shadow-[0_16px_34px_rgba(220,38,38,0.32)] transition-all hover:bg-[#B91C1C] hover:shadow-[0_0_0_6px_rgba(220,38,38,0.10),0_18px_38px_rgba(220,38,38,0.36)]"
                                                >
                                                    <Trash2 className="h-4 w-4 transition-all group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                                                </motion.button>
                                            )}

                                            <motion.button
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                whileTap={{ scale: 0.92 }}
                                                onClick={() => fileInputRef.current?.click()}
                                                className="group rounded-2xl border border-orange-300/60 bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] p-3 text-white shadow-[0_16px_34px_rgba(249,115,22,0.32)] transition-all hover:shadow-[0_0_0_6px_rgba(249,115,22,0.12),0_18px_38px_rgba(249,115,22,0.38)]"
                                            >
                                                <Camera className="h-4 w-4 transition-all group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                </div>

                                <form onSubmit={handleSave} className="space-y-5 pt-2">
                                    <motion.div
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.24, delay: 0.03 }}
                                        className="space-y-1.5"
                                    >
                                        <label className="ml-5 text-[10px] font-black uppercase tracking-[0.2em] text-[#9CA3AF]">
                                            Nombre completo
                                        </label>

                                        <div className="relative group">
                                            <User className="absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9CA3AF] transition-all duration-300 group-focus-within:text-[#F97316] group-focus-within:drop-shadow-[0_0_10px_rgba(249,115,22,0.45)]" />
                                            <input
                                                type="text"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                className={`${inputBaseClass} uppercase`}
                                            />
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.24, delay: 0.06 }}
                                        className="space-y-1.5"
                                    >
                                        <label className="ml-5 text-[10px] font-black uppercase tracking-[0.2em] text-[#9CA3AF]">
                                            Teléfono (10 dígitos)
                                        </label>

                                        <div className="relative group">
                                            <Phone className="absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9CA3AF] transition-all duration-300 group-focus-within:text-[#F97316] group-focus-within:drop-shadow-[0_0_10px_rgba(249,115,22,0.45)]" />
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={handlePhoneChange}
                                                maxLength={10}
                                                placeholder="811 000 0000"
                                                className={`${inputBaseClass} pr-20`}
                                            />
                                            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[9px] font-black tracking-widest text-[#CBD5E1]">
                                                {phone.length}/10
                                            </span>
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.24, delay: 0.09 }}
                                        className="space-y-1.5"
                                    >
                                        <label className="ml-5 text-[10px] font-black uppercase tracking-[0.2em] text-[#9CA3AF]">
                                            Correo electrónico
                                        </label>

                                        <div className="relative">
                                            <Mail className="absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 text-[#CBD5E1]" />
                                            <input
                                                type="email"
                                                readOnly
                                                value={user?.email || ''}
                                                className="w-full cursor-not-allowed rounded-[1.45rem] border border-[#E5E7EB] bg-white/50 py-5 pl-16 pr-14 text-sm font-black text-[#9CA3AF] outline-none shadow-[0_16px_35px_rgba(17,24,39,0.025)]"
                                            />
                                            <Shield className="absolute right-6 top-1/2 h-4 w-4 -translate-y-1/2 text-[#16A34A]/50" />
                                        </div>
                                    </motion.div>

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
                                                    <X className="h-4 w-4 flex-shrink-0" />
                                                ) : (
                                                    <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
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
                                        className="group relative mt-5 flex w-full items-center justify-center gap-3 overflow-hidden rounded-full border-none bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] px-8 py-5 text-xs font-black uppercase italic tracking-[0.26em] text-white shadow-[0_22px_55px_rgba(249,115,22,0.32)] outline-none transition-all disabled:cursor-not-allowed disabled:from-gray-300 disabled:via-gray-400 disabled:to-gray-500 disabled:shadow-none"
                                    >
                                        <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />

                                        <span className="relative z-10 flex items-center justify-center gap-3">
                                            {loading ? (
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                            ) : (
                                                <>
                                                    <Save className="h-5 w-5 transition-all group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
                                                    Guardar perfil
                                                </>
                                            )}
                                        </span>
                                    </motion.button>
                                </form>
                            </div>
                        </div>

                        <div className="relative z-10 border-t border-[#E5E7EB] bg-white/45 px-6 py-6 text-center backdrop-blur-xl">
                            <p className="text-[10px] font-black uppercase tracking-[0.42em] text-[#CBD5E1]">
                                Consola de Usuario
                            </p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};