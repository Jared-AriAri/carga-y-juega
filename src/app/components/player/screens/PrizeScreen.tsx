import React, { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Trophy,
    Copy,
    CheckCircle2,
    AlertCircle,
    Calendar,
    ShieldCheck,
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
        <div className="relative flex h-full w-full flex-1 flex-col overflow-y-auto overflow-x-hidden bg-[#F8FAFC] custom-scrollbar">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, scale: 0.82 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full blur-[95px]"
                    style={{ backgroundColor: `${primaryColor}30` }}
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.76 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.08 }}
                    className="absolute -bottom-32 right-[-5rem] h-80 w-80 rounded-full blur-[105px]"
                    style={{ backgroundColor: `${secondaryColor}26` }}
                />

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.85),transparent_40%),linear-gradient(135deg,rgba(249,115,22,0.06),transparent_38%,rgba(194,65,12,0.05))]" />
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-md flex-col px-5 py-6 sm:px-6 sm:py-8">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, ease: 'easeOut' }}
                    className="mb-6 flex flex-col items-center text-center"
                >
                    <motion.div
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 170, damping: 13 }}
                        className="relative mb-5 flex h-20 w-20 items-center justify-center"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.14, 1], opacity: [0.22, 0.38, 0.22] }}
                            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute inset-0 rounded-[2rem] blur-[45px]"
                            style={{ backgroundColor: primaryColor }}
                        />

                        <div
                            className="relative flex h-20 w-20 items-center justify-center rounded-[2rem] border bg-white shadow-[0_24px_70px_rgba(17,24,39,0.13)]"
                            style={{
                                borderColor: `${primaryColor}35`,
                                boxShadow: `0 24px 70px rgba(17,24,39,0.13), 0 0 0 7px ${primaryColor}10`
                            }}
                        >
                            <div
                                className="absolute inset-0 rounded-[2rem]"
                                style={{
                                    background: `radial-gradient(circle at top left, ${primaryColor}20, transparent 52%), radial-gradient(circle at bottom right, ${secondaryColor}18, transparent 48%)`
                                }}
                            />

                            <Trophy className="relative z-10 h-10 w-10 text-[#FBBF24] drop-shadow-[0_0_16px_rgba(251,191,36,0.55)]" strokeWidth={2.6} />
                        </div>

                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                            className="absolute -inset-4"
                        >
                            <Sparkles className="absolute left-0 top-3 h-4 w-4 text-[#FBBF24] drop-shadow-[0_0_10px_rgba(251,191,36,0.55)]" />
                            <Sparkles className="absolute bottom-3 right-0 h-3.5 w-3.5 text-[#F97316] drop-shadow-[0_0_10px_rgba(249,115,22,0.45)]" />
                        </motion.div>
                    </motion.div>

                    <div className="mb-3 flex justify-center">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-white/80 px-4 py-2 shadow-[0_14px_35px_rgba(17,24,39,0.06)] backdrop-blur-xl">
                            <BadgeCheck className="h-4 w-4" style={{ color: primaryColor }} />
                            <span className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: primaryColor }}>
                                Canje disponible
                            </span>
                        </div>
                    </div>

                    <h2 className="text-4xl font-black uppercase italic leading-[0.82] tracking-tighter text-[#111827] sm:text-5xl">
                        ¡Premio <br />
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage: `linear-gradient(90deg, ${primaryColor}, #EA580C, ${secondaryColor})`
                            }}
                        >
                            listo!
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-[280px] text-[10px] font-black uppercase leading-relaxed tracking-[0.18em] text-[#6B7280]">
                        Felicidades, {playerName}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 22, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.36, ease: 'easeOut', delay: 0.04 }}
                    className="mb-6 overflow-hidden rounded-[3rem] border border-white/70 bg-white p-1.5 shadow-[0_32px_90px_rgba(17,24,39,0.14)]"
                    style={{
                        boxShadow: `0 32px 90px rgba(17,24,39,0.14), 0 22px 55px ${primaryColor}20`
                    }}
                >
                    <div className="relative overflow-hidden rounded-[2.7rem] bg-white">
                        <div className="relative h-40 overflow-hidden bg-[#111827]">
                            {redemption.image_url ? (
                                <motion.img
                                    src={redemption.image_url}
                                    alt={redemption.prizeName}
                                    initial={{ scale: 1.06 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.7, ease: 'easeOut' }}
                                    className="h-full w-full object-cover opacity-85"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-[#F3F4F6]">
                                    <Zap className="h-14 w-14 text-[#CBD5E1]" />
                                </div>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />

                            <div className="absolute left-5 top-4">
                                <div
                                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.22em] text-white shadow-[0_12px_30px_rgba(0,0,0,0.24)] backdrop-blur-xl"
                                    style={{
                                        background: `linear-gradient(90deg, ${primaryColor}CC, ${secondaryColor}CC)`
                                    }}
                                >
                                    <Gift className="h-3 w-3 text-white" />
                                    Oficial
                                </div>
                            </div>

                            <div className="absolute bottom-5 left-5 right-5">
                                <p className="mb-2 text-[9px] font-black uppercase tracking-[0.24em] text-white/65">
                                    {businessName}
                                </p>
                                <h3 className="break-words text-2xl font-black uppercase italic leading-[0.9] tracking-tighter text-white drop-shadow-[0_16px_36px_rgba(0,0,0,0.42)]">
                                    {redemption.prizeName}
                                </h3>
                            </div>
                        </div>

                        <div className="relative flex h-7 items-center bg-white">
                            <div className="absolute left-[-14px] h-7 w-7 rounded-full border border-[#E5E7EB] bg-[#F8FAFC]" />
                            <div className="absolute right-[-14px] h-7 w-7 rounded-full border border-[#E5E7EB] bg-[#F8FAFC]" />
                            <div className="mx-7 w-full border-t-2 border-dashed border-[#E5E7EB]" />
                        </div>

                        <div className="px-5 pb-5 pt-3">
                            <div className="mb-5 flex justify-center">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.94, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    transition={{ duration: 0.3, ease: 'easeOut', delay: 0.08 }}
                                    className="relative rounded-[2.2rem] border border-[#E5E7EB] bg-white p-4 shadow-[0_20px_55px_rgba(17,24,39,0.08)]"
                                >
                                    <div
                                        className="absolute inset-0 rounded-[2.2rem] opacity-60"
                                        style={{
                                            background: `radial-gradient(circle at top left, ${primaryColor}10, transparent 52%), radial-gradient(circle at bottom right, ${secondaryColor}10, transparent 48%)`
                                        }}
                                    />

                                    <div className="relative rounded-[1.7rem] border border-[#F3F4F6] bg-white p-3">
                                        <QRCode value={redemption.code} size={148} level="H" />
                                    </div>
                                </motion.div>
                            </div>

                            <div className="space-y-4">
                                <motion.div
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleCopy}
                                    className="group relative cursor-pointer rounded-[2rem] border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-4 text-center shadow-[0_14px_32px_rgba(17,24,39,0.035)] transition-all duration-300 hover:border-[#F97316] hover:bg-white"
                                >
                                    <span className="mb-2 block text-[9px] font-black uppercase tracking-[0.28em] text-[#9CA3AF]">
                                        Código de premio
                                    </span>

                                    <div className="flex items-center justify-center gap-3">
                                        <span className="break-all font-mono text-2xl font-black tracking-widest text-[#111827]">
                                            {redemption.code}
                                        </span>

                                        <AnimatePresence mode="wait">
                                            {copied ? (
                                                <motion.span
                                                    key="copied"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                >
                                                    <CheckCircle2 size={19} className="text-[#16A34A] drop-shadow-[0_0_8px_rgba(22,163,74,0.25)]" />
                                                </motion.span>
                                            ) : (
                                                <motion.span
                                                    key="copy"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                >
                                                    <Copy size={19} className="text-[#CBD5E1] transition-all group-hover:text-[#F97316] group-hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.35)]" />
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="rounded-[1.6rem] border border-[#E5E7EB] bg-white/80 p-4 shadow-[0_14px_32px_rgba(17,24,39,0.035)]">
                                        <div className="mb-2 flex items-center gap-2">
                                            <Calendar className="h-4 w-4" style={{ color: primaryColor }} />
                                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#9CA3AF]">
                                                Estado
                                            </span>
                                        </div>

                                        <div className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${isExpired ? 'border-[#FCA5A5] bg-[#FEF2F2]' : 'border-[#BBF7D0] bg-[#F0FDF4]'}`}>
                                            <span className={`h-1.5 w-1.5 rounded-full ${isExpired ? 'bg-[#DC2626]' : 'bg-[#16A34A]'}`} />
                                            <span className={`text-[9px] font-black uppercase ${isExpired ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
                                                {isExpired ? 'Expirado' : 'Válido'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="rounded-[1.6rem] border border-[#E5E7EB] bg-white/80 p-4 shadow-[0_14px_32px_rgba(17,24,39,0.035)]">
                                        <div className="mb-2 flex items-center gap-2">
                                            <Clock3 className="h-4 w-4" style={{ color: secondaryColor }} />
                                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#9CA3AF]">
                                                Vence en
                                            </span>
                                        </div>

                                        <span className="text-sm font-black uppercase text-[#111827]">
                                            {timeRemaining}
                                        </span>
                                    </div>
                                </div>

                                <div className="rounded-[1.7rem] border border-[#FDE68A] bg-[#FFFBEB] p-4">
                                    <div className="flex gap-3">
                                        <AlertCircle size={18} className="mt-0.5 shrink-0 text-[#D97706]" />
                                        <div className="min-w-0">
                                            <span className="mb-1 block text-[8px] font-black uppercase tracking-[0.22em] text-[#D97706]">
                                                Instrucciones
                                            </span>
                                            <p className="text-xs font-bold italic leading-relaxed text-[#92400E]">
                                                {redemption.instructions || 'Presenta este código al personal para validar tu premio.'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {playerEmail && (
                                    <div className="flex items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white/70 px-4 py-3 shadow-[0_12px_28px_rgba(17,24,39,0.035)]">
                                        <Mail size={13} className="shrink-0 text-[#9CA3AF]" />
                                        <p className="truncate text-center text-[10px] font-bold text-[#6B7280]">
                                            Se enviará copia a <span className="font-black text-[#111827]">{playerEmail}</span>
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="border-t border-[#E5E7EB] bg-[#F8FAFC] px-6 py-4 text-center">
                            <p className="text-[8px] font-black uppercase tracking-[0.34em] text-[#9CA3AF]">
                                Validación {businessName} Oficial
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.button
                    whileHover={{ scale: isSending ? 1 : 1.018, y: isSending ? 0 : -2 }}
                    whileTap={{ scale: isSending ? 1 : 0.965 }}
                    onClick={handleFinalize}
                    disabled={isSending}
                    className="group relative mb-3 flex h-16 w-full items-center justify-center gap-3 overflow-hidden rounded-full border-none px-6 text-white shadow-[0_22px_55px_rgba(249,115,22,0.34)] transition-all disabled:cursor-wait disabled:opacity-70"
                    style={{
                        background: `linear-gradient(90deg, ${primaryColor}, #EA580C, ${secondaryColor})`,
                        boxShadow: `0 22px 55px ${primaryColor}34`
                    }}
                >
                    <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />

                    <span className="relative z-10 flex items-center justify-center gap-3">
                        {isSending ? (
                            <>
                                <Loader2 className="h-5 w-5 animate-spin" />
                                <span className="text-sm font-black uppercase italic tracking-[0.18em] text-white">
                                    Procesando...
                                </span>
                            </>
                        ) : (
                            <>
                                <span className="text-sm font-black uppercase italic tracking-[0.18em] text-white">
                                    Guardar y finalizar
                                </span>
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </>
                        )}
                    </span>
                </motion.button>
            </div>
        </div>
    )
}

export default PrizeScreen