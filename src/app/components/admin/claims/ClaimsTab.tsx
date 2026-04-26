import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    QrCode, Camera, ShieldCheck, AlertCircle,
    Loader2, CheckCircle2, X, Search, RefreshCw, ArrowRight, TicketCheck
} from 'lucide-react';
import { Html5QrcodeScanner } from 'html5-qrcode';

export const ClaimsTab = ({ claims, redeemReward }: any) => {
    const [isScanning, setIsScanning] = useState(false);
    const [manualCode, setManualCode] = useState('');
    const [status, setStatus] = useState<{ type: 'success' | 'error' | 'idle'; msg: string }>({ type: 'idle', msg: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let scanner: any = null;

        if (isScanning) {
            scanner = new Html5QrcodeScanner(
                "reader",
                { fps: 10, qrbox: { width: 250, height: 250 } },
                false
            );

            scanner.render(onScanSuccess, onScanFailure);
        }

        return () => {
            if (scanner) {
                scanner.clear().catch((error: any) => console.error("Failed to clear scanner", error));
            }
        };
    }, [isScanning]);

    async function onScanSuccess(decodedText: string) {
        setIsScanning(false);
        handleRedeem(decodedText);
    }

    function onScanFailure(error: any) {
        // Silently continue
    }

    const handleRedeem = async (code: string) => {
        if (!code) return;
        setLoading(true);
        setStatus({ type: 'idle', msg: '' });

        try {
            const res = await redeemReward(code);
            if (res.success) {
                setStatus({ type: 'success', msg: 'RECOMPENSA ENTREGADA EXITOSAMENTE' });
                setManualCode('');
            } else {
                setStatus({ type: 'error', msg: res.error || 'CÓDIGO INVÁLIDO O YA CANJEADO' });
            }
        } catch (error) {
            setStatus({ type: 'error', msg: 'ERROR DE CONEXIÓN AL VALIDAR' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setIsScanning(true); setStatus({ type: 'idle', msg: '' }); }}
                    className="flex flex-col items-center justify-center p-8 bg-[#006847] text-white rounded-[2.5rem] border-none cursor-pointer shadow-xl shadow-green-900/20 group"
                >
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                        <Camera className="w-8 h-8" />
                    </div>
                    <span className="font-black text-xs uppercase tracking-widest">Escanear QR</span>
                </motion.button>

                <div className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 flex flex-col justify-center">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 ml-2">Validación Manual</span>
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                        <input
                            type="text"
                            placeholder="ID DE RECOMPENSA"
                            value={manualCode}
                            onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                            className="w-full pl-12 pr-14 py-4 bg-white border-none rounded-2xl text-xs font-black outline-none focus:ring-2 focus:ring-[#006847] transition-all shadow-sm"
                        />
                        <button
                            onClick={() => handleRedeem(manualCode)}
                            disabled={!manualCode || loading}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#006847] text-white rounded-xl border-none cursor-pointer disabled:bg-gray-200"
                        >
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isScanning && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[800] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-6"
                    >
                        <button
                            onClick={() => setIsScanning(false)}
                            className="absolute top-10 right-10 p-4 bg-white/10 rounded-full text-white border-none cursor-pointer hover:bg-white/20 transition-colors"
                        >
                            <X size={24} />
                        </button>
                        <div className="w-full max-w-[400px] overflow-hidden rounded-[3rem] border-4 border-[#006847] bg-white shadow-2xl">
                            <div id="reader"></div>
                        </div>
                        <p className="text-white font-black text-xs uppercase tracking-[0.3em] mt-8 animate-pulse text-center">
                            Apunta al código del socio
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {status.type !== 'idle' && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={`p-6 rounded-[2rem] flex items-center gap-4 border ${status.type === 'success'
                                ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                                : 'bg-red-50 border-red-100 text-red-700'
                            }`}
                    >
                        {status.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                        <div className="flex-1">
                            <p className="font-black text-[10px] uppercase tracking-widest">{status.msg}</p>
                        </div>
                        <button onClick={() => setStatus({ type: 'idle', msg: '' })} className="p-2 hover:bg-black/5 rounded-full border-none cursor-pointer text-inherit">
                            <X size={16} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="bg-white rounded-[3rem] border border-gray-100 overflow-hidden">
                <div className="p-6 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white rounded-xl shadow-sm text-[#006847]">
                            <TicketCheck size={18} />
                        </div>
                        <span className="font-black text-[10px] uppercase tracking-widest text-gray-500">Últimos Cobros</span>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-[#006847] transition-colors border-none bg-transparent cursor-pointer">
                        <RefreshCw size={14} />
                    </button>
                </div>

                <div className="divide-y divide-gray-50">
                    {loading ? (
                        <div className="p-20 flex flex-col items-center justify-center">
                            <Loader2 className="w-8 h-8 animate-spin text-[#006847] mb-4" />
                            <p className="font-black text-[9px] uppercase tracking-[0.2em] text-gray-400">Procesando...</p>
                        </div>
                    ) : (!claims || claims.length === 0) ? (
                        <div className="p-20 flex flex-col items-center justify-center opacity-30">
                            <QrCode size={40} className="mb-4" />
                            <p className="font-black text-[9px] uppercase tracking-[0.2em]">Sin historial</p>
                        </div>
                    ) : (
                        claims.filter((c: any) => c.redeemed).slice(0, 5).map((claim: any) => (
                            <div key={claim.id} className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
                                        <ShieldCheck size={20} />
                                    </div>
                                    <div>
                                        <p className="font-black text-xs uppercase text-gray-900">{claim.profiles?.full_name || 'Socio'}</p>
                                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">{claim.rewards_catalog?.title}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Canjeado</p>
                                    <p className="text-[8px] font-bold text-gray-300 uppercase">
                                        {claim.redeemed_at ? new Date(claim.redeemed_at).toLocaleDateString() : 'Hoy'}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};