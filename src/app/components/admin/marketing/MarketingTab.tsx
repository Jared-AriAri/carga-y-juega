import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../../../lib/supabase';
import {
    Mail, Send, Users, Layout, Loader2, CheckCircle2,
    AlertCircle, Sparkles, Type, AlignLeft, Eye, Gift,
    UserX, Megaphone, Trophy, Clock, BarChart3, Smartphone, Monitor, Download
} from 'lucide-react';

type FieldKey = 'subject' | 'message' | 'audience';

type FieldErrors = Partial<Record<FieldKey, string>>;

export const MarketingTab = ({ users, claims }: any) => {
    const submitLockRef = useRef(false);
    const [sending, setSending] = useState(false);
    const [campaigns, setCampaigns] = useState<any[]>([]);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | 'idle'; msg: string }>({ type: 'idle', msg: '' });
    const [previewMode, setPreviewMode] = useState(false);
    const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop'>('desktop');
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

    const safeUsers = Array.isArray(users) ? users : [];
    const safeClaims = Array.isArray(claims) ? claims : [];

    const [formData, setFormData] = useState({
        subject: '',
        audience: 'all',
        template: 'promo',
        message: ''
    });

    const allWinners = safeUsers.filter((u: any) =>
        safeClaims.some((c: any) => c.user_id === u.id)
    ) || [];

    const winnersPending = safeUsers.filter((u: any) =>
        safeClaims.some((c: any) => c.user_id === u.id && !c.redeemed)
    ) || [];

    const neverWon = safeUsers.filter((u: any) =>
        !safeClaims.some((c: any) => c.user_id === u.id)
    ) || [];

    const fetchCampaigns = async () => {
        const { data } = await supabase
            .from('marketing_campaigns')
            .select('*')
            .order('created_at', { ascending: false });
        if (data) setCampaigns(data);
    };

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const clearFieldError = (field: FieldKey) => {
        setFieldErrors((prev) => {
            const next = { ...prev };
            delete next[field];
            return next;
        });

        if (status.type === 'error') {
            setStatus({ type: 'idle', msg: '' });
        }
    };

    const getTargetEmails = () => {
        let targetEmails: string[] = [];

        if (formData.audience === 'all') targetEmails = safeUsers.map((u: any) => u.email);
        else if (formData.audience === 'total_winners') targetEmails = allWinners.map((u: any) => u.email);
        else if (formData.audience === 'pending_claims') targetEmails = winnersPending.map((u: any) => u.email);
        else if (formData.audience === 'never_won') targetEmails = neverWon.map((u: any) => u.email);

        return targetEmails.filter((email: string) => typeof email === 'string' && email.includes('@'));
    };

    const validate = (targetEmails: string[]) => {
        const nextFieldErrors: FieldErrors = {};

        if (!formData.subject.trim()) {
            nextFieldErrors.subject = 'Ingresa el asunto de la campaña.';
        }

        if (!formData.message.trim()) {
            nextFieldErrors.message = 'Ingresa el contenido del mensaje.';
        }

        if (targetEmails.length === 0) {
            nextFieldErrors.audience = 'Esta audiencia no tiene destinatarios válidos.';
        }

        setFieldErrors(nextFieldErrors);

        if (Object.keys(nextFieldErrors).length > 0) {
            setStatus({
                type: 'error',
                msg: Object.keys(nextFieldErrors).length === 1 ? 'REVISA EL CAMPO MARCADO' : 'COMPLETA LOS CAMPOS OBLIGATORIOS'
            });
            return false;
        }

        setStatus({ type: 'idle', msg: '' });
        return true;
    };

    const exportUsersCSV = () => {
        if (!safeUsers || safeUsers.length === 0 || sending) return;

        const headers = ["Nombre", "Email", "Telefono", "Rol", "Ultima Actualizacion"];
        const rows = safeUsers.map((u: any) => [
            u.full_name || 'Sin Nombre',
            u.email || 'N/A',
            u.phone || 'N/A',
            u.role || 'cliente',
            u.updated_at ? new Date(u.updated_at).toLocaleDateString('es-MX') : 'N/A'
        ]);
        const csvContent = [headers.join(","), ...rows.map((row: any) => row.map((value: any) => `"${value}"`).join(","))].join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `socios_servicio_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();

        if (submitLockRef.current || sending) return;

        const targetEmails = getTargetEmails();

        if (!validate(targetEmails)) return;

        submitLockRef.current = true;
        setSending(true);
        setStatus({ type: 'idle', msg: '' });

        try {
            const { error } = await supabase.functions.invoke('send-marketing-email', {
                body: {
                    subject: formData.subject.trim().toUpperCase(),
                    message: formData.message.trim(),
                    recipients: targetEmails,
                    audience: formData.audience
                }
            });

            if (error) throw error;

            setStatus({ type: 'success', msg: `CAMPAÑA ENVIADA A ${targetEmails.length} SOCIOS` });
            setFormData({ ...formData, subject: '', message: '' });
            setFieldErrors({});
            fetchCampaigns();
        } catch (error: any) {
            setStatus({ type: 'error', msg: 'ERROR EN EL SERVIDOR' });
        } finally {
            setSending(false);
            submitLockRef.current = false;
        }
    };

    const fieldMessage = (field: FieldKey) => {
        if (!fieldErrors[field]) return null;

        return (
            <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="ml-4 mt-2 text-[10px] font-black uppercase leading-relaxed tracking-[0.08em] text-[#DC2626]"
            >
                {fieldErrors[field]}
            </motion.p>
        );
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto pb-20">
            <div className="bg-white p-8 rounded-[3rem] border border-[#E5E7EB] shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-5 text-[#F97316]">
                    <Sparkles size={120} />
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-[#F3F4F6] rounded-2xl text-[#1A1A1A]">
                            <Megaphone size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-black uppercase text-[#1A1A1A] tracking-tighter italic">Mensajería de Servicio</h3>
                            <p className="text-[10px] font-black text-[#6B7280] uppercase tracking-widest mt-1">Marketing de Servicio</p>
                        </div>
                    </div>

                    <button
                        onClick={exportUsersCSV}
                        disabled={sending || safeUsers.length === 0}
                        className="flex items-center justify-center gap-2 px-6 py-4 bg-[#1A1A1A] text-white rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-[#F97316] transition-all shadow-xl border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Download size={16} />
                        Exportar Datos de los Usuarios
                    </button>
                </div>

                <form onSubmit={handleSend} className="space-y-6" noValidate>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-[#6B7280] ml-4">Audiencia</label>
                            <div className="relative">
                                <Users className={`absolute left-5 top-1/2 -translate-y-1/2 ${fieldErrors.audience ? 'text-[#DC2626]' : 'text-gray-300'}`} size={18} />
                                <select
                                    disabled={sending}
                                    className={`w-full pl-12 pr-6 py-5 rounded-[1.5rem] border-none font-bold text-sm outline-none focus:ring-2 appearance-none cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed ${fieldErrors.audience ? 'bg-red-50 text-[#DC2626] ring-2 ring-[#DC2626]' : 'bg-[#F3F4F6] focus:ring-[#F97316]'}`}
                                    value={formData.audience}
                                    onChange={(e) => {
                                        clearFieldError('audience');
                                        setFormData({ ...formData, audience: e.target.value });
                                    }}
                                >
                                    <option value="all">TODOS LOS SOCIOS ({safeUsers.length || 0})</option>
                                    <option value="total_winners">GANADORES ({allWinners.length})</option>
                                    <option value="pending_claims">POR CANJEAR ({winnersPending.length})</option>
                                    <option value="never_won">SIN PREMIOS ({neverWon.length})</option>
                                </select>
                            </div>
                            <AnimatePresence>{fieldMessage('audience')}</AnimatePresence>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-[#6B7280] ml-4">Plantilla</label>
                            <div className="relative">
                                <Layout className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                <select
                                    disabled={sending}
                                    className="w-full pl-12 pr-6 py-5 rounded-[1.5rem] bg-[#F3F4F6] border-none font-bold text-sm outline-none focus:ring-2 focus:ring-[#F97316] appearance-none cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                                    value={formData.template}
                                    onChange={(e) => setFormData({ ...formData, template: e.target.value })}
                                >
                                    <option value="promo">ESTILO INDUSTRIAL</option>
                                    <option value="alert">ESTILO ALERTA</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-[#6B7280] ml-4">Asunto *</label>
                        <div className="relative">
                            <Type className={`absolute left-5 top-1/2 -translate-y-1/2 ${fieldErrors.subject ? 'text-[#DC2626]' : 'text-gray-300'}`} size={18} />
                            <input
                                placeholder="Escribe el encabezado..."
                                disabled={sending}
                                className={`w-full pl-12 pr-6 py-5 rounded-[1.5rem] border-none font-bold text-sm outline-none focus:ring-2 disabled:opacity-70 disabled:cursor-not-allowed ${fieldErrors.subject ? 'bg-red-50 text-[#DC2626] ring-2 ring-[#DC2626]' : 'bg-[#F3F4F6] focus:ring-[#F97316]'}`}
                                value={formData.subject}
                                onChange={(e) => {
                                    clearFieldError('subject');
                                    setFormData({ ...formData, subject: e.target.value });
                                }}
                            />
                        </div>
                        <AnimatePresence>{fieldMessage('subject')}</AnimatePresence>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center px-4">
                            <label className="text-[10px] font-black uppercase text-[#6B7280]">Contenido *</label>
                            <div className="flex gap-2">
                                {previewMode && (
                                    <div className="flex bg-[#F3F4F6] rounded-full p-1 mr-2 border border-[#E5E7EB]">
                                        <button type="button" disabled={sending} onClick={() => setPreviewDevice('mobile')} className={`p-1.5 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed ${previewDevice === 'mobile' ? 'bg-white shadow-sm text-[#F97316]' : 'text-gray-400'}`}><Smartphone size={14} /></button>
                                        <button type="button" disabled={sending} onClick={() => setPreviewDevice('desktop')} className={`p-1.5 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed ${previewDevice === 'desktop' ? 'bg-white shadow-sm text-[#F97316]' : 'text-gray-400'}`}><Monitor size={14} /></button>
                                    </div>
                                )}
                                <button
                                    type="button"
                                    disabled={sending}
                                    onClick={() => setPreviewMode(!previewMode)}
                                    className={`flex items-center gap-2 text-[10px] font-black px-5 py-2 rounded-full border-none cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed ${previewMode ? 'bg-[#DC2626] text-white' : 'bg-[#F97316]/10 text-[#F97316] hover:bg-[#F97316]/20'}`}
                                >
                                    <Eye size={14} /> {previewMode ? 'EDITAR' : 'VISTA PREVIA'}
                                </button>
                            </div>
                        </div>

                        <div className="relative">
                            {!previewMode ? (
                                <textarea
                                    placeholder="Redacta el mensaje..."
                                    disabled={sending}
                                    className={`w-full p-8 rounded-[2rem] border-none font-bold text-sm outline-none focus:ring-2 min-h-[200px] resize-none disabled:opacity-70 disabled:cursor-not-allowed ${fieldErrors.message ? 'bg-red-50 text-[#DC2626] ring-2 ring-[#DC2626]' : 'bg-[#F3F4F6] focus:ring-[#F97316]'}`}
                                    value={formData.message}
                                    onChange={(e) => {
                                        clearFieldError('message');
                                        setFormData({ ...formData, message: e.target.value });
                                    }}
                                />
                            ) : (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`w-full flex justify-center bg-[#F3F4F6] rounded-[2.5rem] py-12 px-4 border-2 border-dashed overflow-hidden ${fieldErrors.message ? 'border-[#DC2626]' : 'border-[#E5E7EB]'}`}>
                                    <div className="bg-white shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 overflow-hidden" style={{ width: previewDevice === 'mobile' ? '360px' : '100%', maxWidth: '600px', borderRadius: '48px' }}>
                                        <div className="bg-[#1A1A1A] p-12 text-center relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-b from-[#F97316]/20 to-transparent opacity-50" />
                                            <div className="relative z-10">
                                                <div className="inline-block p-4 bg-white rounded-[2rem] shadow-2xl mb-6">
                                                    <img src="/images/logo.jpg" className="h-10 w-auto object-contain" alt="Logo" />
                                                </div>
                                                <h1 className="text-white text-2xl font-black uppercase tracking-tighter leading-none italic">
                                                    NOTICIAS <br /> <span className="text-[#F97316]">DE SERVICIO</span>
                                                </h1>
                                            </div>
                                        </div>
                                        <div className="p-12">
                                            <div className="mb-10">
                                                <span className="text-[10px] font-black text-[#F97316] uppercase tracking-[0.3em] mb-2 block">Actualización de Servicio</span>
                                                <h2 className="text-[#1A1A1A] text-2xl font-black uppercase tracking-tighter leading-[1.1] italic">
                                                    {formData.subject || 'ASUNTO DE EJEMPLO'}
                                                </h2>
                                            </div>
                                            <div className="text-[#6B7280] text-base leading-relaxed font-medium whitespace-pre-wrap mb-12">
                                                {formData.message || 'Escribe el mensaje...'}
                                            </div>
                                            <div className="text-center">
                                                <button type="button" className="w-full py-5 bg-gradient-to-r from-[#F97316] to-[#C2410C] text-white rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-orange-500/20 border-none">
                                                    ABRIR LA APP AHORA
                                                </button>
                                            </div>
                                        </div>
                                        <div className="bg-[#F3F4F6] p-10 text-center border-t border-[#E5E7EB]">
                                            <p className="text-[9px] font-black text-[#6B7280] uppercase tracking-widest mb-3 italic">ESTACIÓN DE SERVICIO</p>
                                            <p className="text-[10px] font-bold text-gray-400 leading-relaxed uppercase">© 2026 Todos los derechos reservados.</p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                        <AnimatePresence>{fieldMessage('message')}</AnimatePresence>
                    </div>

                    <AnimatePresence>
                        {status.type !== 'idle' && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className={`p-6 rounded-[2rem] flex items-center gap-4 border-2 ${status.type === 'success' ? 'bg-green-50 border-green-100 text-[#16A34A]' : 'bg-red-50 border-red-100 text-[#DC2626]'}`}>
                                {status.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                                <span className="text-[11px] font-black uppercase tracking-widest">{status.msg}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.button
                        whileHover={{ scale: sending ? 1 : 1.01 }}
                        whileTap={{ scale: sending ? 1 : 0.99 }}
                        type="submit"
                        disabled={sending}
                        className={`w-full py-6 rounded-full font-black text-sm uppercase shadow-2xl border-none flex items-center justify-center transition-all shadow-orange-500/30 ${sending ? 'bg-gray-400 text-white cursor-not-allowed' : 'bg-gradient-to-r from-[#F97316] to-[#C2410C] text-white cursor-pointer'}`}
                    >
                        {sending ? <Loader2 className="animate-spin" size={24} /> : (
                            <div className="flex items-center gap-3 tracking-[0.2em]">
                                <Send size={20} /> ENVIAR CAMPAÑA
                            </div>
                        )}
                    </motion.button>
                </form>
            </div>

            <div className="bg-white rounded-[3rem] border border-[#E5E7EB] shadow-xl overflow-hidden">
                <div className="p-8 border-b border-[#F3F4F6] flex justify-between items-center bg-[#F3F4F6]/50 text-[#1A1A1A]">
                    <div className="flex items-center gap-3">
                        <Clock size={20} className="text-[#F97316]" />
                        <h3 className="text-lg font-black uppercase tracking-tighter italic">Historial de Campañas</h3>
                    </div>
                    <button onClick={fetchCampaigns} disabled={sending} className="text-[10px] font-black text-[#F97316] uppercase border-none bg-transparent hover:underline disabled:opacity-50 disabled:cursor-not-allowed">Refrescar</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-[#1A1A1A]">
                                <th className="px-8 py-5 text-[9px] font-black uppercase text-gray-400 tracking-widest">Fecha</th>
                                <th className="px-8 py-5 text-[9px] font-black uppercase text-gray-400 tracking-widest">Contenido</th>
                                <th className="px-8 py-5 text-[9px] font-black uppercase text-gray-400 tracking-widest text-right">Alcance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F3F4F6]">
                            {campaigns.length > 0 ? campaigns.map((c) => (
                                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-6 text-xs font-bold text-[#6B7280]">{new Date(c.created_at).toLocaleDateString('es-MX', { day: '2-digit', month: 'short' })}</td>
                                    <td className="px-8 py-6">
                                        <p className="text-sm font-black text-[#1A1A1A] uppercase leading-none tracking-tight italic">{c.subject}</p>
                                        <p className="text-[10px] text-[#6B7280] mt-1 italic">{c.audience_type}</p>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex flex-col items-end">
                                            <span className="text-sm font-black text-[#1A1A1A]">{c.total_recipients}</span>
                                            <span className="text-[9px] font-black text-gray-300 uppercase">Impactos</span>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan={3} className="px-8 py-20 text-center"><BarChart3 size={40} className="mx-auto text-gray-200 mb-4" /><p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Sin registros</p></td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};