import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Camera, ShieldCheck, AlertCircle, Loader2,
    CheckCircle2, X, Search, ArrowRight, Gift, History, QrCode
} from 'lucide-react';
import { Html5Qrcode } from 'html5-qrcode';
import QRCode from 'react-qr-code';

export const ClaimsTab = ({ claims, redeemReward }: any) => {
    const [isScanning, setIsScanning] = useState(false);
    const [manualCode, setManualCode] = useState('');
    const [status, setStatus] = useState<{ type: 'success' | 'error' | 'idle'; msg: string; data?: any }>({ type: 'idle', msg: '' });
    const [loading, setLoading] = useState(false);

    const scannerRef = useRef<Html5Qrcode | null>(null);

    useEffect(() => {
        if (isScanning) {
            // Esperamos a que termine la animación para no congelar el UI
            const timer = setTimeout(() => {
                startCamera();
            }, 400);
            return () => clearTimeout(timer);
        } else {
            stopCamera();
        }
    }, [isScanning]);

    const startCamera = async () => {
        try {
            const scanner = new Html5Qrcode("reader");
            scannerRef.current = scanner;

            await scanner.start(
                { facingMode: "environment" },
                { fps: 15, qrbox: { width: 250, height: 250 } },
                (decodedText) => {
                    handleRedeem(decodedText);
                    setIsScanning(false);
                },
                () => { } // Silencioso en errores de escaneo
            );
        } catch (err) {
            console.error("Error al iniciar cámara:", err);
            setIsScanning(false);
            setStatus({ type: 'error', msg: 'NO SE PUDO ACCEDER A LA CÁMARA' });
        }
    };

    const stopCamera = async () => {
        if (scannerRef.current) {
            try {
                if (scannerRef.current.isScanning) {
                    await scannerRef.current.stop();
                }
                scannerRef.current = null;
            } catch (err) {
                console.error("Error al detener cámara:", err);
            }
        }
    };

    const handleRedeem = async (code: string) => {
        if (!code) return;
        setLoading(true);
        setStatus({ type: 'idle', msg: '' });
        try {
            const res = await redeemReward(code);
            if (res.success) {
                setStatus({ type: 'success', msg: 'CANJE EXITOSO', data: { code, title: res.prizeName } });
                setManualCode('');
            } else {
                setStatus({ type: 'error', msg: res.error || 'CÓDIGO INVÁLIDO' });
            }
        } catch (error) {
            setStatus({ type: 'error', msg: 'ERROR DE CONEXIÓN' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <style>{`
                #reader video { border-radius: 2.5rem !important; object-fit: cover !important; width: 100% !important; height: 100% !important; }
                #reader { border: none !important; }
            `}</style>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                    onClick={() => { setIsScanning(true); setStatus({ type: 'idle', msg: '' }); }}
                    className="flex flex-col items-center justify-center p-8 bg-[#006847] text-white rounded-[2.5rem] border-none cursor-pointer shadow-xl active:scale-95 transition-transform"
                >
                    <Camera className="w-8 h-8 mb-3" />
                    <span className="font-black text-[10px] uppercase tracking-widest">Escanear QR</span>
                </button>

                <div className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 flex flex-col justify-center">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-4">Entrada Manual</span>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="CÓDIGO DE PREMIO"
                            value={manualCode}
                            onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                            className="w-full pl-6 pr-14 py-4 bg-white border border-gray-100 rounded-2xl text-xs font-black outline-none focus:ring-2 focus:ring-[#006847]"
                        />
                        <button
                            onClick={() => handleRedeem(manualCode)}
                            disabled={!manualCode || loading}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-[#006847] text-white rounded-xl border-none"
                        >
                            {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isScanning && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[800] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
                    >
                        <div className="w-full max-w-[400px] flex flex-col items-center">
                            <div className="w-full flex justify-between items-center mb-8 px-4">
                                <span className="text-white font-black text-[10px] uppercase tracking-widest">Scanner Pemex</span>
                                <button onClick={() => setIsScanning(false)} className="p-3 bg-white/10 rounded-full text-white border-none cursor-pointer">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="w-full aspect-square overflow-hidden rounded-[3.5rem] border-4 border-[#006847] bg-black relative">
                                <div id="reader" className="w-full h-full"></div>
                                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                                    <div className="w-52 h-52 border-2 border-emerald-500/50 rounded-3xl animate-pulse" />
                                </div>
                            </div>

                            <p className="text-white font-black text-[10px] uppercase tracking-[0.4em] mt-10 text-center">
                                Detectando código...
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Status Feedback */}
            <AnimatePresence>
                {status.type !== 'idle' && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`rounded-[2.5rem] p-1 shadow-2xl ${status.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}
                    >
                        <div className="bg-white rounded-[2.3rem] p-6 flex items-center gap-6">
                            <div className={`p-4 rounded-2xl ${status.type === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                {status.type === 'success' ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />}
                            </div>
                            <div className="flex-1">
                                <h4 className="text-xs font-black text-gray-900 uppercase">{status.msg}</h4>
                                {status.data && <p className="font-mono text-[10px] text-gray-400 mt-1 uppercase tracking-widest">{status.data.title} • {status.data.code}</p>}
                            </div>
                            <button onClick={() => setStatus({ type: 'idle', msg: '' })} className="p-2 text-gray-300 border-none bg-transparent cursor-pointer">
                                <X size={20} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Historial */}
            <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 bg-gray-50/50 border-b border-gray-100 flex items-center gap-3">
                    <History size={18} className="text-gray-400" />
                    <span className="font-black text-[10px] uppercase tracking-widest text-gray-500">Historial de Canjes</span>
                </div>

                <div className="divide-y divide-gray-50 max-h-[400px] overflow-y-auto custom-scrollbar">
                    {(!claims || claims.length === 0) ? (
                        <div className="p-16 flex flex-col items-center opacity-20">
                            <QrCode size={40} />
                            <p className="text-[9px] font-black uppercase mt-4">Sin registros</p>
                        </div>
                    ) : (
                        claims.map((claim: any) => (
                            <div key={claim.id} className="p-5 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${claim.redeemed ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-400'}`}>
                                        <Gift size={20} />
                                    </div>
                                    <div>
                                        <p className="font-black text-xs uppercase text-gray-900 leading-none mb-1">{claim.profiles?.full_name}</p>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[9px] font-bold text-gray-400 uppercase">{claim.rewards_catalog?.title}</span>
                                            <span className="text-[9px] font-mono font-black text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">{claim.code}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className={`px-2.5 py-1 rounded-full text-[8px] font-black uppercase mb-1 ${claim.redeemed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {claim.redeemed ? 'Entregado' : 'Pendiente'}
                                    </div>
                                    <p className="text-[8px] font-bold text-gray-300 uppercase">
                                        {claim.redeemed_at ? new Date(claim.redeemed_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '---'}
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