import React, { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Copy, CheckCircle2, AlertCircle, Calendar, ShieldCheck, Zap, Mail, Loader2 } from 'lucide-react'
import QRCode from 'react-qr-code'
import { supabase } from '../../../../lib/supabase'

interface Props {
    redemption: {
        id: string
        code: string
        prizeName: string
        expiresAt: string
        description?: string | null
        instructions?: string | null
        image_url?: string | null
        game_session_id?: string
    }
    primaryColor: string
    secondaryColor: string
    playerName: string
    playerEmail: string
    businessName: string
    businessSlug: string
    logoUrl?: string
    onClose: () => void
}

export const PrizeScreen: React.FC<Props> = ({
    redemption,
    primaryColor,
    secondaryColor,
    playerName,
    playerEmail,
    businessName,
    businessSlug,
    logoUrl,
    onClose,
}) => {
    const [copied, setCopied] = useState(false)
    const [now, setNow] = useState(Date.now())
    const [isSending, setIsSending] = useState(false)

    useEffect(() => {
        const interval = window.setInterval(() => setNow(Date.now()), 1000)
        return () => window.clearInterval(interval)
    }, [])

    const expiresAt = new Date(redemption.expiresAt).getTime()
    const remainingMs = Math.max(expiresAt - now, 0)
    const isExpired = remainingMs <= 0

    const timeRemaining = useMemo(() => {
        if (remainingMs <= 0) return 'Expirado'
        const days = Math.floor(remainingMs / (1000 * 60 * 60 * 24))
        const hours = Math.floor((remainingMs / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((remainingMs / (1000 * 60)) % 60)
        if (days > 0) return `${days}d ${hours}h`
        if (hours > 0) return `${hours}h ${minutes}m`
        return `${Math.ceil(remainingMs / 1000)}s`
    }, [remainingMs])

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(redemption.code)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch { }
    }

    const handleFinalize = async () => {
        if (!playerEmail?.includes('@')) {
            onClose()
            return
        }

        setIsSending(true)
        try {
            await supabase.functions.invoke('send-prize-email', {
                body: {
                    email: playerEmail.trim().toLowerCase(),
                    playerName,
                    prizeName: redemption.prizeName,
                    prizeCode: redemption.code,
                    businessName,
                    primaryColor,
                    instructions: redemption.instructions,
                    imageUrl: redemption.image_url
                }
            })
        } catch (error) {
            console.error('Error:', error)
        } finally {
            setIsSending(false)
            onClose()
        }
    }

    return (
        <div className="flex-1 flex flex-col w-full max-w-lg mx-auto bg-white overflow-y-auto custom-scrollbar h-full">
            <div className="px-5 py-6 sm:px-8">
                <div className="flex flex-col items-center text-center mb-6">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg mb-3"
                        style={{ backgroundColor: primaryColor }}
                    >
                        <Trophy className="w-6 h-6 text-white" />
                    </motion.div>
                    <h2 className="text-2xl font-black italic uppercase tracking-tighter leading-tight text-gray-900">
                        ¡Canje <span style={{ color: primaryColor }}>Disponible!</span>
                    </h2>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">
                        Felicidades, {playerName}
                    </p>
                </div>

                <div className="relative bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.08)] overflow-hidden mb-8">
                    <div className="w-full h-40 relative bg-gray-900">
                        {redemption.image_url ? (
                            <img src={redemption.image_url} alt={redemption.prizeName} className="w-full h-full object-cover opacity-80" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                <Zap className="w-12 h-12 text-gray-300" />
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute bottom-4 left-6 right-6 text-white">
                            <span className="text-[8px] font-black uppercase tracking-[0.2em] bg-white/20 backdrop-blur-md px-2 py-1 rounded-md mb-2 inline-block">
                                {businessName} Oficial
                            </span>
                            <h3 className="text-2xl font-black italic uppercase tracking-tighter leading-none">
                                {redemption.prizeName}
                            </h3>
                        </div>
                    </div>

                    <div className="relative h-6 bg-white flex items-center">
                        <div className="absolute left-[-12px] w-6 h-6 rounded-full bg-white border border-gray-100" />
                        <div className="absolute right-[-12px] w-6 h-6 rounded-full bg-white border border-gray-100" />
                        <div className="w-full border-t-2 border-dashed border-gray-100 mx-5" />
                    </div>

                    <div className="p-6 flex flex-col items-center">
                        <div className="p-4 bg-white border border-gray-50 rounded-3xl shadow-sm mb-6">
                            <QRCode value={redemption.code} size={150} level="H" />
                        </div>

                        <div className="w-full space-y-4">
                            <div
                                onClick={handleCopy}
                                className="group relative w-full py-4 rounded-2xl bg-gray-50 border-2 border-transparent hover:border-gray-200 transition-all active:scale-[0.98] cursor-pointer text-center"
                            >
                                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400">Codigo de Premio</span>
                                <div className="flex items-center justify-center gap-3 mt-1">
                                    <span className="text-2xl font-mono font-black tracking-widest text-gray-900">{redemption.code}</span>
                                    {copied ? <CheckCircle2 size={18} style={{ color: primaryColor }} /> : <Copy size={18} className="text-gray-300 group-hover:text-gray-500" />}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-gray-50/50 p-3 rounded-2xl flex items-center gap-3 border border-gray-100/50">
                                    <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center">
                                        <Calendar size={16} style={{ color: primaryColor }} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[8px] font-black text-gray-400 uppercase">Estado</span>
                                        <span className="text-[10px] font-bold" style={{ color: isExpired ? '#EF4444' : '#10B981' }}>
                                            {isExpired ? 'Expirado' : 'Válido'}
                                        </span>
                                    </div>
                                </div>
                                <div className="bg-gray-50/50 p-3 rounded-2xl flex items-center gap-3 border border-gray-100/50">
                                    <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center">
                                        <ShieldCheck size={16} style={{ color: secondaryColor }} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[8px] font-black text-gray-400 uppercase">Vence en</span>
                                        <span className="text-[10px] font-bold text-gray-900">{timeRemaining}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-amber-50/50 rounded-2xl p-4 border border-amber-100/50 flex gap-3">
                                <AlertCircle size={18} className="text-amber-500 shrink-0" />
                                <div className="flex flex-col">
                                    <span className="text-[8px] font-black uppercase tracking-widest text-amber-700 mb-1">Instrucciones</span>
                                    <p className="text-xs font-bold text-amber-900 leading-snug">
                                        {redemption.instructions || 'Presenta este código al personal para validar tu premio.'}
                                    </p>
                                </div>
                            </div>

                            {playerEmail && (
                                <div className="flex items-center justify-center gap-2 py-2">
                                    <Mail size={12} className="text-gray-400" />
                                    <p className="text-[10px] font-bold text-gray-500 text-center">
                                        Copia enviada a <span className="text-gray-900">{playerEmail}</span>
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-gray-50 py-3 px-6 text-center border-t border-gray-100">
                        <p className="text-[8px] font-black text-gray-400 uppercase tracking-[0.4em]">Validación {businessName} Oficial</p>
                    </div>
                </div>

                <button
                    onClick={handleFinalize}
                    disabled={isSending}
                    className="w-full h-14 rounded-2xl font-black uppercase italic tracking-[0.15em] text-white shadow-xl transition-all active:scale-95 border-none cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                    style={{ background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)` }}
                >
                    {isSending ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            PROCESANDO...
                        </>
                    ) : (
                        'Guardar y Finalizar'
                    )}
                </button>
            </div>
        </div>
    )
}

export default PrizeScreen