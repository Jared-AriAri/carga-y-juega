import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Trophy,
    Copy,
    CheckCircle2,
    AlertCircle,
    Calendar,
    Zap,
    Mail,
    Loader2,
    Gift,
    Clock3,
    BadgeCheck,
    ArrowRight,
    Sparkles
} from 'lucide-react'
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
    onClose,
}) => {
    const [copied, setCopied] = useState(false)
    const [now, setNow] = useState(Date.now())
    const [isSending, setIsSending] = useState(false)

    useEffect(() => {
        const interval = window.setInterval(() => setNow(Date.now()), 1000)
        return () => window.clearInterval(interval)
    }, [])

    const expiresAt = useMemo(() => new Date(redemption.expiresAt).getTime(), [redemption.expiresAt])
    const remainingMs = Math.max(expiresAt - now, 0)
    const isExpired = remainingMs <= 0

    const timeRemaining = useMemo(() => {
        if (remainingMs <= 0) return 'Expirado'
        const days = Math.floor(remainingMs / 86400000)
        const hours = Math.floor((remainingMs / 3600000) % 24)
        const minutes = Math.floor((remainingMs / 60000) % 60)
        if (days > 0) return `${days}d ${hours}h`
        if (hours > 0) return `${hours}h ${minutes}m`
        return `${Math.ceil(remainingMs / 1000)}s`
    }, [remainingMs])

    const handleCopy = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(redemption.code)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch { }
    }, [redemption.code])

    const handleFinalize = async () => {
        if (isSending) return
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
            console.error(error)
        } finally {
            setIsSending(false)
            onClose()
        }
    }

    const particles = useMemo(() => [
        { left: '10%', top: '15%', size: 4, delay: 0 },
        { left: '85%', top: '10%', size: 3, delay: 0.5 },
        { left: '20%', top: '45%', size: 3, delay: 1 },
        { left: '90%', top: '40%', size: 4, delay: 0.2 },
    ], [])

    return (
        <div className="absolute inset-0 flex flex-col overflow-y-auto overflow-x-hidden bg-[#F8FAFC] select-none">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                    className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl opacity-20"
                    style={{ backgroundColor: primaryColor }}
                />
                <div
                    className="absolute -bottom-24 right-[-4rem] h-64 w-64 rounded-full blur-3xl opacity-10"
                    style={{ backgroundColor: secondaryColor }}
                />
                {particles.map((p, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: [0, 0.6, 0], y: -30 }}
                        transition={{ duration: 3, repeat: Infinity, delay: p.delay, ease: "linear" }}
                        className="absolute rounded-full will-change-transform"
                        style={{ left: p.left, top: p.top, width: p.size, height: p.size, backgroundColor: primaryColor }}
                    />
                ))}
            </div>

            <div className="relative z-10 flex flex-col items-center px-5 py-8 min-h-full">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="w-full max-w-sm flex flex-col items-center text-center"
                >
                    <div className="relative mb-5">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 rounded-full blur-2xl opacity-30"
                            style={{ backgroundColor: primaryColor }}
                        />
                        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-lg border border-gray-100">
                            <Trophy className="h-10 w-10 text-[#FBBF24]" strokeWidth={2.5} />
                        </div>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur-md mb-4">
                        <BadgeCheck className="h-3.5 w-3.5" style={{ color: primaryColor }} />
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#111827]">Canje disponible</span>
                    </div>

                    <h2 className="text-4xl font-black uppercase italic tracking-tighter text-[#111827] leading-none mb-6">
                        ¡Premio <span style={{ color: primaryColor }}>Listo!</span>
                    </h2>

                    <div className="w-full rounded-[2.5rem] bg-white shadow-xl border border-gray-100 overflow-hidden mb-6">
                        <div className="relative h-36 bg-[#111827]">
                            {redemption.image_url ? (
                                <img src={redemption.image_url} alt="" className="h-full w-full object-cover opacity-90" />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-gray-100">
                                    <Zap className="h-10 w-10 text-gray-300" />
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-4 left-5 text-left">
                                <p className="text-[8px] font-black uppercase tracking-widest text-white/60 mb-1">{businessName}</p>
                                <h3 className="text-xl font-black uppercase italic text-white tracking-tighter leading-none">{redemption.prizeName}</h3>
                            </div>
                        </div>

                        <div className="px-5 py-6 space-y-5">
                            <div className="flex justify-center">
                                <div className="p-3 bg-white border rounded-2xl shadow-inner">
                                    <QRCode value={redemption.code} size={120} level="M" />
                                </div>
                            </div>

                            <button
                                onClick={handleCopy}
                                className="w-full py-4 px-4 bg-gray-50 border border-dashed border-gray-200 rounded-2xl flex items-center justify-between active:bg-gray-100 transition-colors"
                            >
                                <div className="text-left">
                                    <span className="text-[8px] font-black uppercase text-gray-400 block tracking-widest mb-1">Código de canje</span>
                                    <span className="font-mono text-xl font-black tracking-widest text-gray-800">{redemption.code}</span>
                                </div>
                                {copied ? <CheckCircle2 className="text-green-500 h-5 w-5" /> : <Copy className="text-gray-300 h-5 w-5" />}
                            </button>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <Calendar className="h-3 w-3" style={{ color: primaryColor }} />
                                        <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Estado</span>
                                    </div>
                                    <span className={`text-[10px] font-black uppercase ${isExpired ? 'text-red-500' : 'text-green-600'}`}>{isExpired ? 'Expirado' : 'Válido'}</span>
                                </div>
                                <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <Clock3 className="h-3 w-3" style={{ color: secondaryColor }} />
                                        <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Vence</span>
                                    </div>
                                    <span className="text-[10px] font-black uppercase text-gray-800">{timeRemaining}</span>
                                </div>
                            </div>

                            <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3 text-left">
                                <AlertCircle size={16} className="text-amber-600 shrink-0" />
                                <p className="text-[10px] font-bold italic text-amber-800 leading-tight">
                                    {redemption.instructions || 'Muestra este código al personal para validar.'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full space-y-4 mb-6">
                        <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={handleFinalize}
                            disabled={isSending}
                            className="relative flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full text-white font-black uppercase italic tracking-widest shadow-lg disabled:opacity-70"
                            style={{ background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})` }}
                        >
                            {isSending ? <Loader2 className="animate-spin h-5 w-5" /> : (
                                <>
                                    <span className="text-sm">Finalizar</span>
                                    <ArrowRight className="h-4 w-4" />
                                </>
                            )}
                        </motion.button>

                        {playerEmail && (
                            <div className="flex items-center justify-center gap-2">
                                <Mail size={12} className="text-gray-400" />
                                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Copia enviada a {playerEmail}</span>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default PrizeScreen;