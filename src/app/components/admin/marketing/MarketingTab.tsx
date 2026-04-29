import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../../../lib/supabase';
import {
    Mail, Send, Users, Layout, Loader2, CheckCircle2,
    AlertCircle, Sparkles, Type, AlignLeft, Eye, Gift,
    UserX, Megaphone, Trophy, Clock, BarChart3, Smartphone, Monitor, Download
} from 'lucide-react';

export const MarketingTab = ({ users, claims }: any) => {
    const [sending, setSending] = useState(false);
    const [campaigns, setCampaigns] = useState<any[]>([]);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | 'idle'; msg: string }>({ type: 'idle', msg: '' });
    const [previewMode, setPreviewMode] = useState(false);
    const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop'>('desktop');

    const [formData, setFormData] = useState({
        subject: '',
        audience: 'all',
        template: 'promo',
        message: ''
    });

    const allWinners = users?.filter((u: any) =>
        claims?.some((c: any) => c.user_id === u.id)
    ) || [];

    const winnersPending = users?.filter((u: any) =>
        claims?.some((c: any) => c.user_id === u.id && !c.redeemed)
    ) || [];

    const neverWon = users?.filter((u: any) =>
        !claims?.some((c: any) => c.user_id === u.id)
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

    const exportUsersCSV = () => {
        if (!users || users.length === 0) return;

        const headers = ["Nombre", "Email", "Telefono", "Rol", "Ultima Actualizacion"];
        const rows = users.map((u: any) => [
            u.full_name || 'Sin Nombre',
            u.email || 'N/A',
            u.phone || 'N/A',
            u.role || 'cliente',
            u.updated_at ? new Date(u.updated_at).toLocaleDateString('es-MX') : 'N/A'
        ]);

        const csvContent = [
            headers.join(","),
            ...rows.map((row: any) => row.map((value: any) => `"${value}"`).join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `base_datos_socios_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();

        let targetEmails = [];
        if (formData.audience === 'all') targetEmails = users.map((u: any) => u.email);
        else if (formData.audience === 'total_winners') targetEmails = allWinners.map((u: any) => u.email);
        else if (formData.audience === 'pending_claims') targetEmails = winnersPending.map((u: any) => u.email);
        else if (formData.audience === 'never_won') targetEmails = neverWon.map((u: any) => u.email);

        if (targetEmails.length === 0) {
            setStatus({ type: 'error', msg: 'SIN DESTINATARIOS EN ESTE SEGMENTO' });
            return;
        }

        setSending(true);
        setStatus({ type: 'idle', msg: '' });

        try {
            const { error } = await supabase.functions.invoke('send-marketing-email', {
                body: {
                    subject: formData.subject.toUpperCase(),
                    message: formData.message,
                    recipients: targetEmails,
                    audience: formData.audience
                }
            });

            if (error) throw error;

            setStatus({ type: 'success', msg: `CAMPAÑA ENVIADA A ${targetEmails.length} DESTINATARIOS` });
            setFormData({ ...formData, subject: '', message: '' });
            fetchCampaigns();
        } catch (error: any) {
            setStatus({ type: 'error', msg: 'ERROR AL PROCESAR EL ENVÍO MASIVO' });
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto pb-20">
            <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-5 text-[#006847]">
                    <Sparkles size={120} />
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-[#006847]/10 rounded-2xl text-[#006847]">
                            <Megaphone size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-black uppercase text-gray-900 leading-none tracking-tighter">Centro de Mensajería</h3>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2 italic">Marketing Premium Directo</p>
                        </div>
                    </div>

                    <button
                        onClick={exportUsersCSV}
                        className="flex items-center justify-center gap-2 px-6 py-4 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-black transition-all shadow-xl shadow-gray-200 border-none cursor-pointer"
                    >
                        <Download size={16} />
                        Exportar Base de Datos
                    </button>
                </div>

                <form onSubmit={handleSend} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-4 tracking-widest">Audiencia Objetivo</label>
                            <div className="relative group">
                                <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                <select
                                    className="w-full pl-12 pr-6 py-5 rounded-[1.5rem] bg-gray-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-[#006847] appearance-none cursor-pointer"
                                    value={formData.audience}
                                    onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                                >
                                    <option value="all">TODOS LOS SOCIOS ({users?.length || 0})</option>
                                    <option value="total_winners">GANADORES CONFIRMADOS ({allWinners.length})</option>
                                    <option value="pending_claims">PREMIOS POR COBRAR ({winnersPending.length})</option>
                                    <option value="never_won">SIN VICTORIAS ({neverWon.length})</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-4 tracking-widest">Estilo de Plantilla</label>
                            <div className="relative group">
                                <Layout className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                <select
                                    className="w-full pl-12 pr-6 py-5 rounded-[1.5rem] bg-gray-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-[#006847] appearance-none cursor-pointer"
                                    value={formData.template}
                                    onChange={(e) => setFormData({ ...formData, template: e.target.value })}
                                >
                                    <option value="promo">DISEÑO CORPORATIVO</option>
                                    <option value="alert">DISEÑO DE ALERTA</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 ml-4 tracking-widest">Asunto del Correo</label>
                        <div className="relative group">
                            <Type className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                            <input
                                placeholder="Escribe el encabezado de impacto..."
                                className="w-full pl-12 pr-6 py-5 rounded-[1.5rem] bg-gray-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-[#006847]"
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center px-4">
                            <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Contenido Principal</label>
                            <div className="flex gap-2">
                                {previewMode && (
                                    <div className="flex bg-gray-100 rounded-full p-1 mr-2">
                                        <button
                                            type="button"
                                            onClick={() => setPreviewDevice('mobile')}
                                            className={`p-1.5 rounded-full transition-all ${previewDevice === 'mobile' ? 'bg-white shadow-sm text-[#006847]' : 'text-gray-400'}`}
                                        >
                                            <Smartphone size={14} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setPreviewDevice('desktop')}
                                            className={`p-1.5 rounded-full transition-all ${previewDevice === 'desktop' ? 'bg-white shadow-sm text-[#006847]' : 'text-gray-400'}`}
                                        >
                                            <Monitor size={14} />
                                        </button>
                                    </div>
                                )}
                                <button
                                    type="button"
                                    onClick={() => setPreviewMode(!previewMode)}
                                    className={`flex items-center gap-2 text-[10px] font-black px-4 py-2 rounded-full border-none cursor-pointer transition-all ${previewMode ? 'bg-[#EE3D43] text-white' : 'bg-[#006847]/5 text-[#006847] hover:bg-[#006847]/10'}`}
                                >
                                    <Eye size={14} /> {previewMode ? 'CERRAR VISTA' : 'VISTA REAL'}
                                </button>
                            </div>
                        </div>

                        <div className="relative">
                            {!previewMode ? (
                                <>
                                    <AlignLeft className="absolute left-5 top-6 text-gray-300" size={18} />
                                    <textarea
                                        placeholder="Redacta el mensaje masivo..."
                                        className="w-full pl-12 pr-6 py-6 rounded-[2rem] bg-gray-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-[#006847] min-h-[220px] resize-none"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                    />
                                </>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="w-full flex justify-center bg-[#f0f2f1] rounded-[2.5rem] py-12 px-4 border-2 border-dashed border-gray-200 overflow-hidden"
                                >
                                    <div
                                        className="bg-white shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
                                        style={{
                                            width: previewDevice === 'mobile' ? '360px' : '100%',
                                            maxWidth: '600px',
                                            borderRadius: '40px'
                                        }}
                                    >
                                        <div className="bg-[#006847] p-10 text-center">
                                            <img
                                                src="/images/logo.jpg"
                                                className="w-20 h-20 rounded-[20px] mx-auto mb-4 border-4 border-white/20 shadow-lg"
                                                alt="Logo"
                                            />
                                            <h1 className="text-white text-xl font-black uppercase tracking-tighter leading-tight">
                                                Noticias de <br /> Carga y Juega
                                            </h1>
                                        </div>
                                        <div className="p-10">
                                            <h2 className="text-gray-900 text-lg font-black uppercase tracking-tight mb-6 border-b border-gray-50 pb-4">
                                                {formData.subject || 'ASUNTO DE EJEMPLO'}
                                            </h2>
                                            <div className="text-gray-600 text-sm leading-relaxed font-medium whitespace-pre-wrap mb-10 italic">
                                                {formData.message || 'Escribe el contenido para verlo aquí...'}
                                            </div>
                                            <div className="text-center">
                                                <div className="inline-block bg-[#EE3D43] text-white px-10 py-4 rounded-[18px] font-black text-xs uppercase tracking-widest shadow-xl shadow-[#EE3D43]/20">
                                                    Entrar a la App
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-[#f8fafc] p-10 text-center border-top border-gray-100">
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Síguenos en nuestras estaciones</p>
                                            <p className="text-[10px] font-bold text-gray-300 leading-relaxed uppercase">
                                                © 2026 CARGA Y JUEGA | ALCARAZ <br />
                                                Todos los derechos reservados.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>

                    <AnimatePresence>
                        {status.type !== 'idle' && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                                className={`p-6 rounded-[2rem] flex items-center gap-4 border-2 ${status.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-red-50 border-red-100 text-red-700'}`}
                            >
                                {status.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                                <span className="text-[11px] font-black uppercase tracking-widest">{status.msg}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.button
                        whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                        type="submit"
                        disabled={sending}
                        className="w-full py-6 bg-[#006847] text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.4em] shadow-2xl border-none cursor-pointer flex items-center justify-center gap-4 disabled:bg-gray-200 transition-all shadow-[#006847]/20"
                    >
                        {sending ? (
                            <Loader2 className="animate-spin" size={22} />
                        ) : (
                            <><Send size={20} /> DISPARAR CAMPAÑA PREMIUM</>
                        )}
                    </motion.button>
                </form>
            </div>

            <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                    <div className="flex items-center gap-3 text-gray-900">
                        <Clock size={20} className="text-[#006847]" />
                        <h3 className="text-lg font-black uppercase tracking-tighter">Historial de Campañas</h3>
                    </div>
                    <button
                        onClick={fetchCampaigns}
                        className="text-[10px] font-black text-[#006847] uppercase cursor-pointer border-none bg-transparent hover:underline"
                    >
                        Sincronizar
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-900">
                                <th className="px-8 py-5 text-[9px] font-black uppercase text-gray-400 tracking-widest">Fecha</th>
                                <th className="px-8 py-5 text-[9px] font-black uppercase text-gray-400 tracking-widest">Asunto Enviado</th>
                                <th className="px-8 py-5 text-[9px] font-black uppercase text-gray-400 tracking-widest">Segmento</th>
                                <th className="px-8 py-5 text-[9px] font-black uppercase text-gray-400 tracking-widest text-right">Impacto</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {campaigns.length > 0 ? campaigns.map((c) => (
                                <tr key={c.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-6 text-xs font-bold text-gray-400">
                                        {new Date(c.created_at).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-sm font-black text-gray-900 uppercase leading-none">{c.subject}</p>
                                        <p className="text-[10px] text-gray-400 mt-1 line-clamp-1">{c.message}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="px-3 py-1 bg-[#006847]/5 rounded-full text-[9px] font-black text-[#006847] uppercase border border-[#006847]/10 italic">
                                            {c.audience_type}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex flex-col items-end">
                                            <span className="text-sm font-black text-gray-900">{c.total_recipients}</span>
                                            <span className="text-[9px] font-black text-gray-300 uppercase leading-none">Personas</span>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={4} className="px-8 py-20 text-center">
                                        <BarChart3 size={40} className="mx-auto text-gray-100 mb-4" />
                                        <p className="text-[10px] font-black text-gray-200 uppercase tracking-widest italic">Historial de marketing vacío</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};