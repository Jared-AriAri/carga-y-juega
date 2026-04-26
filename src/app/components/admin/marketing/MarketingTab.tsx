import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail, Send, Users, Target, Layout,
    Loader2, CheckCircle2, AlertCircle, Sparkles,
    Type, AlignLeft, Eye, Gift, UserCheck, UserX, Megaphone, Trophy
} from 'lucide-react';

export const MarketingTab = ({ users, claims }: any) => {
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | 'idle'; msg: string }>({ type: 'idle', msg: '' });
    const [previewMode, setPreviewMode] = useState(false);

    const [formData, setFormData] = useState({
        subject: '',
        audience: 'all',
        template: 'promo',
        message: ''
    });

    const allWinners = users?.filter((u: any) =>
        claims?.some((c: any) => c.profile_id === u.id)
    ) || [];

    const winnersPending = users?.filter((u: any) =>
        claims?.some((c: any) => c.profile_id === u.id && !c.redeemed)
    ) || [];

    const winnersClaimed = users?.filter((u: any) =>
        claims?.some((c: any) => c.profile_id === u.id && c.redeemed)
    ) || [];

    const neverWon = users?.filter((u: any) =>
        !claims?.some((c: any) => c.profile_id === u.id)
    ) || [];

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        setSending(true);
        setStatus({ type: 'idle', msg: '' });

        let targetEmails = [];
        if (formData.audience === 'all') targetEmails = users.map((u: any) => u.email);
        else if (formData.audience === 'total_winners') targetEmails = allWinners.map((u: any) => u.email);
        else if (formData.audience === 'pending_claims') targetEmails = winnersPending.map((u: any) => u.email);
        else if (formData.audience === 'never_won') targetEmails = neverWon.map((u: any) => u.email);

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    recipients: targetEmails
                })
            });

            if (response.ok) {
                setStatus({ type: 'success', msg: `CAMPAÑA DISPARADA A ${targetEmails.length} DESTINATARIOS` });
                setFormData({ subject: '', audience: 'all', template: 'promo', message: '' });
            } else {
                throw new Error();
            }
        } catch (error) {
            setStatus({ type: 'error', msg: 'FALLO EN LA CONEXIÓN CON EL SERVIDOR DE CORREO' });
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Sparkles size={120} />
                </div>

                <div className="flex items-center gap-4 mb-10">
                    <div className="p-4 bg-[#006847]/10 rounded-2xl text-[#006847]">
                        <Megaphone size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-black uppercase text-gray-900 leading-none tracking-tighter">Centro de Mensajería</h3>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2 italic">Selecciona un segmento de impacto</p>
                    </div>
                </div>

                <form onSubmit={handleSend} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-4 tracking-widest">Segmentar por Estado</label>
                            <div className="relative group">
                                <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#006847]" size={18} />
                                <select
                                    className="w-full pl-12 pr-6 py-5 rounded-[1.5rem] bg-gray-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-[#006847] appearance-none cursor-pointer transition-all"
                                    value={formData.audience}
                                    onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                                >
                                    <option value="all">TODOS LOS USUARIOS ({users?.length || 0})</option>
                                    <option value="total_winners">TODOS LOS GANADORES ({allWinners.length})</option>
                                    <option value="pending_claims">GANADORES CON PREMIO PENDIENTE ({winnersPending.length})</option>
                                    <option value="never_won">USUARIOS QUE NO HAN GANADO ({neverWon.length})</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-4 tracking-widest">Tema de Diseño</label>
                            <div className="relative group">
                                <Layout className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#006847]" size={18} />
                                <select
                                    className="w-full pl-12 pr-6 py-5 rounded-[1.5rem] bg-gray-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-[#006847] appearance-none cursor-pointer"
                                    value={formData.template}
                                    onChange={(e) => setFormData({ ...formData, template: e.target.value })}
                                >
                                    <option value="promo">ESTILO PROMOCIONAL</option>
                                    <option value="alert">ESTILO INFORMATIVO</option>
                                    <option value="welcome">ESTILO BIENVENIDA</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 ml-4 tracking-widest">Asunto del Email</label>
                        <div className="relative group">
                            <Type className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#006847]" size={18} />
                            <input
                                placeholder="Escribe un título que genere clics..."
                                className="w-full pl-12 pr-6 py-5 rounded-[1.5rem] bg-gray-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-[#006847] transition-all"
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center px-4">
                            <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Cuerpo del Mensaje</label>
                            <button
                                type="button"
                                onClick={() => setPreviewMode(!previewMode)}
                                className="flex items-center gap-2 text-[10px] font-black text-[#006847] border-none bg-[#006847]/5 px-3 py-1.5 rounded-full cursor-pointer hover:bg-[#006847]/10 transition-all"
                            >
                                <Eye size={14} /> {previewMode ? 'MODO EDICIÓN' : 'VISTA PREVIA'}
                            </button>
                        </div>

                        <div className="relative">
                            {!previewMode ? (
                                <>
                                    <AlignLeft className="absolute left-5 top-6 text-gray-300" size={18} />
                                    <textarea
                                        placeholder="Redacta tu mensaje aquí..."
                                        className="w-full pl-12 pr-6 py-6 rounded-[2rem] bg-gray-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-[#006847] min-h-[200px] resize-none transition-all"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                    />
                                </>
                            ) : (
                                <div className="w-full p-8 rounded-[2rem] bg-gray-900 text-white font-medium text-sm min-h-[200px] shadow-2xl border-4 border-[#006847]/30">
                                    <p className="text-[#006847] font-black text-[10px] mb-2 uppercase tracking-[0.3em]">Previsualización Real</p>
                                    <p className="font-black text-lg mb-6 border-b border-white/10 pb-4">{formData.subject || '(Sin asunto definido)'}</p>
                                    <div className="whitespace-pre-wrap opacity-70 text-xs leading-relaxed italic">{formData.message || 'Escribe contenido para verlo aquí...'}</div>
                                </div>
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
                        className="w-full py-6 bg-[#006847] text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.4em] shadow-xl shadow-green-900/20 border-none cursor-pointer flex items-center justify-center gap-4 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all"
                    >
                        {sending ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                ESTABLECIENDO CONEXIÓN...
                            </>
                        ) : (
                            <>
                                <Send size={20} />
                                ENVIAR A {
                                    formData.audience === 'all' ? users.length :
                                        formData.audience === 'total_winners' ? allWinners.length :
                                            formData.audience === 'pending_claims' ? winnersPending.length :
                                                neverWon.length
                                } SOCIOS
                            </>
                        )}
                    </motion.button>
                </form>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Usuarios Totales', value: users?.length || 0, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
                    { label: 'Ganadores Totales', value: allWinners.length, icon: Trophy, color: 'text-amber-500', bg: 'bg-amber-50' },
                    { label: 'Pendientes Cobro', value: winnersPending.length, icon: Gift, color: 'text-red-500', bg: 'bg-red-50' },
                    { label: 'Sin Victorias', value: neverWon.length, icon: UserX, color: 'text-gray-400', bg: 'bg-gray-50' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
                            <stat.icon size={22} />
                        </div>
                        <div>
                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                            <p className="text-2xl font-black text-gray-900 leading-none">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};