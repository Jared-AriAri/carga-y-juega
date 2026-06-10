import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trophy, Gift, Calendar, CheckCircle2, Clock, ChevronRight, Fuel, Loader2, Zap, ArrowLeft, Copy, CheckCircle, AlertCircle } from 'lucide-react'
import { useRewards } from '../../../hooks/user/useRewards'
import QRCode from 'react-qr-code'

interface RewardsModalProps {
    isOpen: boolean
    onClose: () => void
}

const safeParseDate = (dateStr: string | null): Date | null => {
    if (!dateStr) return null
    const clean = String(dateStr).trim()
    if (clean.includes('T')) {
        return new Date(clean)
    }
    if (clean.includes(' ')) {
        return new Date(clean.replace(' ', 'T'))
    }
    return new Date(clean.replace(/-/g, '/'))
}

export const RewardsModal: React.FC<RewardsModalProps> = ({ isOpen, onClose }) => {
    const { rewards, loading } = useRewards()
    const [selectedReward, setSelectedReward] = useState<any>(null)
    const [copied, setCopied] = useState(false)
    const [now, setNow] = useState(new Date())

    useEffect(() => {
        if (!isOpen) return
        const interval = setInterval(() => {
            setNow(new Date())
        }, 10000)
        return () => clearInterval(interval)
    }, [isOpen])

    const handleCopy = async (code: string) => {
        try {
            await navigator.clipboard.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch { }
    }

    const resetAndClose = () => {
        setSelectedReward(null)
        onClose()
    }

    const isExpired = (expiresAt: string | null) => {
        const expiry = safeParseDate(expiresAt)
        if (!expiry) return false
        return expiry < now
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[600] flex items-center justify-center overflow-hidden p-0 sm:p-6 lg:p-8">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={resetAndClose}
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
                        className="relative flex h-[100dvh] w-full max-w-full flex-col overflow-hidden border border-white/20 bg-[#F8FAFC] shadow-[0_45px_140px_rgba(0,0,0,0.65)] sm:h-[88vh] sm:max-w-[500px] sm:rounded-[3rem]"
                    >
                        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C]" />
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(194,65,12,0.10),transparent_28%)]" />

                        <div className="absolute left-5 top-6 z-50 sm:left-8 sm:top-8">
                            <AnimatePresence>
                                {selectedReward && (
                                    <motion.button
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        whileHover={{ scale: 1.08, x: -2 }}
                                        whileTap={{ scale: 0.92 }}
                                        transition={{ duration: 0.12, ease: 'easeOut' }}
                                        onClick={() => setSelectedReward(null)}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FED7AA] bg-white/90 text-[#F97316] shadow-[0_14px_35px_rgba(17,24,39,0.08)] backdrop-blur-xl transition-colors duration-150 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
                                    >
                                        <ArrowLeft size={20} strokeWidth={3} />
                                    </motion.button>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="absolute right-5 top-6 z-50 sm:right-8 sm:top-8">
                            <motion.button
                                whileHover={{ rotate: 90, scale: 1.08 }}
                                whileTap={{ scale: 0.92 }}
                                transition={{ duration: 0.12, ease: 'easeOut' }}
                                onClick={resetAndClose}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/90 text-[#111827] shadow-[0_14px_35px_rgba(17,24,39,0.08)] backdrop-blur-xl transition-colors duration-150 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </motion.button>
                        </div>

                        <AnimatePresence mode="wait">
                            {!selectedReward ? (
                                <motion.div
                                    key="list"
                                    initial={{ opacity: 0, x: -24 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 24 }}
                                    transition={{ duration: 0.28, ease: 'easeOut' }}
                                    className="relative z-10 flex h-full min-h-0 flex-col"
                                >
                                    <div className="relative shrink-0 px-8 pb-6 pt-14 text-center sm:pt-16">
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.86, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            transition={{ duration: 0.34, ease: 'easeOut' }}
                                            className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center"
                                        >
                                            <div className="absolute inset-0 rounded-[2rem] bg-[#F97316]/25 blur-2xl" />
                                            <div className="relative flex h-20 w-20 items-center justify-center rounded-[2rem] border border-[#FED7AA] bg-gradient-to-br from-white via-[#FFF7ED] to-[#FFEDD5] shadow-[0_25px_70px_rgba(249,115,22,0.22)]">
                                                <Trophy className="h-9 w-9 text-[#F97316] drop-shadow-[0_0_12px_rgba(249,115,22,0.35)]" />
                                            </div>
                                        </motion.div>

                                        <p className="mb-4 text-[10px] font-black uppercase tracking-[0.34em] text-[#F97316]">
                                            Historial exclusivo
                                        </p>

                                        <h2 className="text-4xl font-black uppercase italic leading-[0.82] tracking-tighter text-[#111827] sm:text-5xl">
                                            Mis <br />
                                            <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] bg-clip-text text-transparent">
                                                premios
                                            </span>
                                        </h2>

                                        <p className="mx-auto mt-5 max-w-xs text-[10px] font-black uppercase leading-relaxed tracking-[0.18em] text-[#6B7280]">
                                            Consulta tus recompensas ganadas y códigos disponibles
                                        </p>
                                    </div>

                                    <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-28 custom-scrollbar sm:px-6">
                                        {loading ? (
                                            <div className="flex flex-col items-center justify-center gap-4 py-24">
                                                <div className="relative flex h-20 w-20 items-center justify-center">
                                                    <div className="absolute inset-0 rounded-full bg-[#F97316]/15 blur-2xl" />
                                                    <Loader2 className="relative h-10 w-10 animate-spin text-[#F97316] drop-shadow-[0_0_12px_rgba(249,115,22,0.35)]" />
                                                </div>
                                                <span className="text-center text-[10px] font-black uppercase tracking-[0.22em] text-[#9CA3AF]">
                                                    Consultando historial...
                                                </span>
                                            </div>
                                        ) : rewards.length > 0 ? (
                                            <div className="space-y-4">
                                                {rewards.map((item, index) => (
                                                    <RewardCard
                                                        key={item.id}
                                                        item={item}
                                                        index={index}
                                                        onClick={() => setSelectedReward(item)}
                                                        isExpired={isExpired(item.expires_at)}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                transition={{ duration: 0.28, ease: 'easeOut' }}
                                                className="flex flex-col items-center px-10 py-24 text-center"
                                            >
                                                <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
                                                    <div className="absolute inset-0 rounded-[2rem] bg-[#CBD5E1]/30 blur-2xl" />
                                                    <div className="relative flex h-20 w-20 items-center justify-center rounded-[2rem] border border-[#E5E7EB] bg-white shadow-[0_18px_50px_rgba(17,24,39,0.06)]">
                                                        <Zap className="h-10 w-10 text-[#CBD5E1]" />
                                                    </div>
                                                </div>

                                                <p className="text-2xl font-black uppercase italic tracking-tighter text-[#9CA3AF]">
                                                    Sin premios aún
                                                </p>

                                                <p className="mt-3 text-[10px] font-black uppercase leading-relaxed tracking-[0.16em] text-[#CBD5E1]">
                                                    Cuando ganes una recompensa aparecerá aquí
                                                </p>
                                            </motion.div>
                                        )}
                                    </div>

                                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/95 to-transparent p-6">
                                        <div className="rounded-full border border-[#E5E7EB] bg-white/75 px-5 py-3 shadow-[0_16px_35px_rgba(17,24,39,0.06)] backdrop-blur-xl">
                                            <p className="text-[8px] font-black uppercase tracking-[0.35em] text-[#9CA3AF]">
                                                Selecciona para ver detalles
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="detail"
                                    initial={{ opacity: 0, x: 24 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -24 }}
                                    transition={{ duration: 0.28, ease: 'easeOut' }}
                                    className="relative z-10 flex h-full min-h-0 flex-col overflow-y-auto px-6 py-14 custom-scrollbar sm:px-8 sm:py-16"
                                >
                                    <div className="flex flex-col items-center text-center">
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9, y: 14 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            transition={{ duration: 0.34, ease: 'easeOut' }}
                                            className="relative mb-8 mt-6"
                                        >
                                            <div className="absolute inset-0 rounded-[3rem] bg-[#F97316]/20 blur-3xl" />
                                            <div className="relative rounded-[2.6rem] border border-[#FED7AA] bg-white p-4 shadow-[0_30px_90px_rgba(17,24,39,0.12)]">
                                                <div className="rounded-[2rem] border border-[#F3F4F6] bg-white p-4">
                                                    <QRCode
                                                        value={selectedReward.code || "PENDING"}
                                                        size={180}
                                                        level="H"
                                                        fgColor={isExpired(selectedReward.expires_at) || selectedReward.redeemed ? "#9CA3AF" : "#000000"}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>

                                        <div className="w-full space-y-6">
                                            <motion.div
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.24, delay: 0.04 }}
                                            >
                                                <span className="text-[10px] font-black uppercase tracking-[0.34em] text-[#F97316]">
                                                    Recompensa
                                                </span>

                                                <h3 className="mt-2 text-3xl font-black uppercase italic leading-[0.9] tracking-tighter text-[#111827] sm:text-4xl">
                                                    {selectedReward.rewards_catalog.title}
                                                </h3>
                                            </motion.div>

                                            <motion.div
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.24, delay: 0.08 }}
                                                onClick={() => !isExpired(selectedReward.expires_at) && !selectedReward.redeemed && handleCopy(selectedReward.code)}
                                                className={`group w-full rounded-[2rem] border bg-white/90 px-5 py-5 shadow-[0_16px_35px_rgba(17,24,39,0.04)] transition-all duration-300 ${isExpired(selectedReward.expires_at) || selectedReward.redeemed ? 'border-[#E5E7EB] opacity-60 cursor-not-allowed' : 'border-[#E5E7EB] cursor-pointer active:scale-[0.98] hover:border-[#F97316] hover:shadow-[0_0_0_5px_rgba(249,115,22,0.10),0_18px_40px_rgba(249,115,22,0.08)]'}`}
                                            >
                                                <span className="mb-2 block text-[8px] font-black uppercase tracking-[0.3em] text-[#9CA3AF]">
                                                    Código para canjear
                                                </span>

                                                <div className="flex items-center justify-center gap-3">
                                                    <span className={`break-all font-mono text-2xl font-black tracking-widest ${isExpired(selectedReward.expires_at) || selectedReward.redeemed ? 'text-[#9CA3AF] line-through' : 'text-[#111827]'}`}>
                                                        {selectedReward.code || '------'}
                                                    </span>

                                                    {!isExpired(selectedReward.expires_at) && !selectedReward.redeemed && (
                                                        copied ? (
                                                            <CheckCircle size={19} className="shrink-0 text-[#16A34A] drop-shadow-[0_0_8px_rgba(22,163,74,0.25)]" />
                                                        ) : (
                                                            <Copy size={19} className="shrink-0 text-[#CBD5E1] transition-all group-hover:text-[#F97316] group-hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.35)]" />
                                                        )
                                                    )}
                                                </div>
                                            </motion.div>

                                            <motion.div
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.24, delay: 0.12 }}
                                                className="rounded-[2rem] border border-[#E5E7EB] bg-white/80 p-6 text-left shadow-[0_16px_35px_rgba(17,24,39,0.035)]"
                                            >
                                                <p className="mb-3 text-[9px] font-black uppercase tracking-[0.22em] text-[#9CA3AF]">
                                                    Descripción
                                                </p>

                                                <p className="text-sm font-bold italic leading-relaxed text-[#6B7280]">
                                                    {selectedReward.rewards_catalog.description || 'Sin descripción disponible para este premio.'}
                                                </p>
                                            </motion.div>

                                            <motion.div
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.24, delay: 0.16 }}
                                                className={`rounded-[2rem] border p-5 text-center ${selectedReward.redeemed ? 'border-[#BBF7D0] bg-[#F0FDF4]' : isExpired(selectedReward.expires_at) ? 'border-[#FCA5A5] bg-[#FEF2F2]' : 'border-[#FED7AA] bg-[#FFF7ED]'}`}
                                            >
                                                <div className="mb-2 flex items-center justify-center gap-2">
                                                    {selectedReward.redeemed ? (
                                                        <>
                                                            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                                                            <span className="text-[9px] font-black uppercase tracking-[0.24em] text-[#16A34A]">
                                                                Premio Canjeado Exitosamente
                                                            </span>
                                                        </>
                                                    ) : isExpired(selectedReward.expires_at) ? (
                                                        <>
                                                            <AlertCircle className="h-4 w-4 text-[#DC2626]" />
                                                            <span className="text-[9px] font-black uppercase tracking-[0.24em] text-[#DC2626]">
                                                                Este premio ha expirado
                                                            </span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Gift className="h-4 w-4 text-[#F97316]" />
                                                            <span className="text-[9px] font-black uppercase tracking-[0.24em] text-[#F97316]">
                                                                Presenta este código al personal
                                                            </span>
                                                        </>
                                                    )}
                                                </div>

                                                <p className={`text-[10px] font-bold uppercase leading-relaxed tracking-[0.12em] ${selectedReward.redeemed ? 'text-[#16A34A]' : isExpired(selectedReward.expires_at) ? 'text-[#EF4444]' : 'text-[#9CA3AF]'}`}>
                                                    {selectedReward.redeemed
                                                        ? 'Esta recompensa ya fue entregada y validada'
                                                        : isExpired(selectedReward.expires_at)
                                                            ? `Expiró el ${safeParseDate(selectedReward.expires_at)?.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })} ${safeParseDate(selectedReward.expires_at)?.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })} hrs`
                                                            : 'El QR y el código pertenecen a esta recompensa'
                                                    }
                                                </p>
                                            </motion.div>
                                        </div>
                                    </div>

                                    <div className="mt-12 mb-2 text-center">
                                        <p className="text-[9px] font-black uppercase tracking-[0.44em] text-[#CBD5E1]">
                                            Validación oficial
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}

const RewardCard = ({ item, index, onClick, isExpired }: { item: any, index: number, onClick: () => void, isExpired: boolean }) => {
    const catalog = item.rewards_catalog
    const createdDate = safeParseDate(item.created_at)?.toLocaleDateString('es-MX', { day: '2-digit', month: 'short' }) || '---'

    const expiry = safeParseDate(item.expires_at)
    const expireDate = expiry
        ? `${expiry.toLocaleDateString('es-MX', { day: '2-digit', month: 'short' })} - ${expiry.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })} hrs`
        : null

    return (
        <motion.div
            initial={{ opacity: 0, x: -20, y: 8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: index * 0.045, duration: 0.26, ease: 'easeOut' }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`group relative flex cursor-pointer items-center gap-4 overflow-hidden rounded-[2rem] border bg-white/90 p-4 shadow-[0_16px_35px_rgba(17,24,39,0.04)] transition-all duration-300 ${isExpired && !item.redeemed ? 'border-[#FCA5A5]/60 bg-red-50/50 hover:border-[#EF4444]' : 'border-[#E5E7EB] hover:border-[#F97316]/60 hover:shadow-[0_0_0_5px_rgba(249,115,22,0.08),0_20px_50px_rgba(249,115,22,0.12)]'}`}
        >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className={`absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl ${isExpired && !item.redeemed ? 'bg-red-500/10' : 'bg-[#F97316]/10'}`} />
                <div className={`absolute -bottom-12 left-10 h-24 w-24 rounded-full blur-2xl ${isExpired && !item.redeemed ? 'bg-rose-500/10' : 'bg-[#EA580C]/10'}`} />
            </div>

            <div className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border shadow-inner ${isExpired && !item.redeemed ? 'border-red-200 bg-red-50 opacity-60' : 'border-[#FED7AA] bg-[#FFF7ED]'}`}>
                {catalog.image_url ? (
                    <img
                        src={catalog.image_url}
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${isExpired && !item.redeemed ? 'grayscale' : ''}`}
                        alt=""
                    />
                ) : (
                    <div className={`flex h-full w-full items-center justify-center ${isExpired && !item.redeemed ? 'text-red-300' : 'text-[#F97316]'}`}>
                        <Fuel className={`h-6 w-6 ${isExpired && !item.redeemed ? '' : 'drop-shadow-[0_0_8px_rgba(249,115,22,0.25)]'}`} />
                    </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10" />
            </div>

            <div className="relative min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-1 font-mono text-[8px] font-black uppercase tracking-[0.12em] ${isExpired && !item.redeemed ? 'border-red-200 bg-red-50 text-red-500 line-through' : 'border-[#FED7AA] bg-[#FFF7ED] text-[#EA580C]'}`}>
                        Código: {item.code || '---'}
                    </span>

                    <div className="flex items-center gap-1 text-[8px] font-black uppercase tracking-[0.08em] text-[#9CA3AF]">
                        <Calendar size={10} />
                        {createdDate}
                    </div>
                </div>

                <h3 className={`mb-2 truncate text-lg font-black uppercase italic leading-none tracking-tighter ${isExpired && !item.redeemed ? 'text-gray-400' : 'text-[#111827]'}`}>
                    {catalog.title}
                </h3>

                <div className="flex flex-wrap items-center gap-2">
                    {item.redeemed ? (
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-2.5 py-1">
                            <CheckCircle2 size={10} className="text-[#16A34A]" />
                            <span className="text-[8px] font-black uppercase tracking-widest text-[#16A34A]">
                                Canjeado
                            </span>
                        </div>
                    ) : isExpired ? (
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2.5 py-1">
                            <AlertCircle size={10} className="text-red-500" />
                            <span className="text-[8px] font-black uppercase tracking-widest text-red-500">
                                Expirado
                            </span>
                        </div>
                    ) : (
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1">
                            <Clock size={10} className="text-[#D97706]" />
                            <span className="text-[8px] font-black uppercase tracking-widest text-[#D97706]">
                                Pendiente
                            </span>
                        </div>
                    )}

                    {!item.redeemed && !isExpired && expireDate && (
                        <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400">
                            Expira: {expireDate}
                        </span>
                    )}
                </div>
            </div>

            <div className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${isExpired && !item.redeemed ? 'border-red-100 bg-white text-red-300 group-hover:border-red-500 group-hover:bg-red-500 group-hover:text-white' : 'border-[#E5E7EB] bg-white text-[#CBD5E1] group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-white group-hover:shadow-[0_12px_25px_rgba(249,115,22,0.25)]'}`}>
                <ChevronRight size={18} />
            </div>
        </motion.div>
    )
}