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

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#004d35]/70 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        className="relative w-full max-w-[500px] bg-white rounded-[4rem] shadow-2xl overflow-hidden"
                    >
                        <motion.button
                            whileHover={{ rotate: 90, scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={onClose}
                            className="absolute top-10 right-10 p-2 rounded-full hover:bg-gray-100 transition-colors z-10 border-none bg-transparent cursor-pointer"
                        >
                            <X className="w-6 h-6 text-gray-400" />
                        </motion.button>

                        <div className="p-10 sm:p-14">
                            <div className="text-center mb-8">
                                <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase leading-none">Mi Cuenta</h2>
                                <div className="flex items-center justify-center gap-2 mt-3">
                                    <Calendar className="w-3 h-3 text-[#006847]" />
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Miembro desde {joinDate}</span>
                                </div>
                            </div>

                            <div className="flex flex-col items-center mb-10">
                                <motion.div
                                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                    onDragLeave={() => setIsDragging(false)}
                                    onDrop={onDrop}
                                    className="relative"
                                    animate={{ scale: isDragging ? 1.05 : 1 }}
                                >
                                    <div className={`w-32 h-32 rounded-[3.5rem] overflow-hidden border-4 transition-all duration-300 ${isDragging ? 'border-[#EE3D43] bg-red-50' : 'border-[#006847]/10 bg-gray-50'} flex items-center justify-center shadow-xl relative`}>
                                        {user?.avatar_url ? (
                                            <img src={user.avatar_url} className="w-full h-full object-cover" alt="avatar" />
                                        ) : (
                                            <User className="w-14 h-14 text-gray-200" />
                                        )}

                                        <AnimatePresence>
                                            {isDragging && (
                                                <motion.div
                                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                                    className="absolute inset-0 bg-[#EE3D43]/90 flex flex-col items-center justify-center text-white p-4 text-center"
                                                >
                                                    <UploadCloud className="w-8 h-8 mb-1 animate-bounce" />
                                                    <span className="text-[8px] font-black uppercase tracking-tighter">Suelta la imagen</span>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    <input type="file" ref={fileInputRef} onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} accept="image/*" className="hidden" />

                                    <div className="absolute -bottom-2 -left-2">
                                        {user?.avatar_url && (
                                            <motion.button
                                                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                                                onClick={handleRemovePhoto}
                                                className="bg-[#EE3D43] p-3 rounded-2xl text-white shadow-lg border-none cursor-pointer hover:bg-red-700 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </motion.button>
                                        )}
                                    </div>

                                    <div className="absolute -bottom-2 -right-2">
                                        <motion.button
                                            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                                            onClick={() => fileInputRef.current?.click()}
                                            className="bg-[#EE3D43] p-3 rounded-2xl text-white shadow-lg border-none cursor-pointer hover:bg-red-700 transition-colors"
                                        >
                                            <Camera className="w-4 h-4" />
                                        </motion.button>
                                    </div>
                                </motion.div>
                            </div>

                            <form onSubmit={handleSave} className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-gray-400 uppercase ml-5 tracking-[0.2em]">Nombre Completo</label>
                                    <div className="relative group">
                                        <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-[#006847] transition-colors group-focus-within:text-[#EE3D43]" />
                                        <input
                                            type="text"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            className="w-full pl-16 pr-8 py-5 bg-gray-50 border-2 border-transparent focus:border-[#006847] focus:bg-white rounded-[2rem] outline-none transition-all font-bold text-sm uppercase text-gray-900"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-gray-400 uppercase ml-5 tracking-[0.2em]">Teléfono (10 Dígitos)</label>
                                    <div className="relative group">
                                        <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-[#006847] transition-colors group-focus-within:text-[#EE3D43]" />
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={handlePhoneChange}
                                            maxLength={10}
                                            placeholder="811 000 0000"
                                            className="w-full pl-16 pr-8 py-5 bg-gray-50 border-2 border-transparent focus:border-[#006847] focus:bg-white rounded-[2rem] outline-none transition-all font-bold text-sm text-gray-900"
                                        />
                                        <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[9px] font-black text-gray-300 tracking-widest">{phone.length}/10</span>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-gray-400 uppercase ml-5 tracking-[0.2em]">Correo Electrónico</label>
                                    <div className="relative">
                                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                                        <input
                                            type="email"
                                            readOnly
                                            value={user?.email || ''}
                                            className="w-full pl-16 pr-14 py-5 bg-gray-50/50 border-2 border-gray-100 rounded-[2rem] outline-none font-bold text-sm text-gray-400 cursor-not-allowed"
                                        />
                                        <Shield className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500/30" />
                                    </div>
                                </div>

                                <AnimatePresence mode="wait">
                                    {status && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                            className={`flex items-center gap-3 p-5 rounded-[2rem] text-[10px] font-black uppercase tracking-widest ${status.type === 'error' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}
                                        >
                                            {status.type === 'error' ? <X className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                                            {status.msg}
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <motion.button
                                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-6 bg-[#006847] text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-xl transition-all flex items-center justify-center gap-3 mt-4 cursor-pointer border-none disabled:bg-gray-200 disabled:cursor-not-allowed"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Guardar Perfil</>}
                                </motion.button>
                            </form>
                        </div>

                        <div className="bg-gray-50/80 py-6 text-center border-t border-gray-100">
                            <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em]">Consola de Usuario Alcaraz</p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};