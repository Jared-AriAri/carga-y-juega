import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, AlertTriangle, ShieldCheck, Sparkles, Gift, Trophy, Wifi, WifiOff } from 'lucide-react'

interface Props {
    businessName: string
    primaryColor: string
    secondaryColor: string
    activeGame: {
        id: string
        name: string
        description: string
        image_url: string
        difficulty: 'facil' | 'media' | 'dificil'
    }
    onPlay: () => void
    canPlay: boolean
    blockedMessage?: string
    prizesCount?: number
    isSupabaseConnected?: boolean
    lastPlayedAt?: string | null
    logoUrl?: string
}

const WelcomeScreen: React.FC<Props> = ({
    businessName,
    primaryColor,
    secondaryColor,
    activeGame,
    onPlay,
    canPlay,
    blockedMessage,
    prizesCount,
    isSupabaseConnected,
    lastPlayedAt,
    logoUrl
}) => {
    const hasPlayedToday = () => {
        if (!lastPlayedAt) return false
        const last = new Date(lastPlayedAt)
        const now = new Date()
        return (
            last.getFullYear() === now.getFullYear() &&
            last.getMonth() === now.getMonth() &&
            last.getDate() === now.getDate()
        )
    }

    const playedToday = hasPlayedToday()
    const isSystemReady = canPlay && !playedToday

    const getSystemError = () => {
        if (playedToday) return 'Ya jugaste hoy. Vuelve mañana.'
        if (!canPlay) return blockedMessage || 'ACCESO RESTRINGIDO'
        return null
    }

    const systemError = getSystemError()

    const difficultyLabels = {
        facil: { label: 'Principiante', color: '#10B981' },
        media: { label: 'Intermedio', color: '#F59E0B' },
        dificil: { label: 'Experto', color: '#EF4444' }
    }

    const currentDiff = difficultyLabels[activeGame.difficulty || 'media']

    return (
        <div className="relative flex min-h-0 w-full flex-1 flex-col overflow-y-auto overflow-x-hidden bg-[#F8FAFC] px-5 py-6 custom-scrollbar sm:px-6">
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

            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
                className="relative z-10 mx-auto flex w-full max-w-sm flex-1 flex-col"
            >
                <div className="mb-6 flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.86, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.34, ease: 'easeOut' }}
                        className="relative mb-5 flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40"
                    >
                        <div
                            className="absolute inset-0 rounded-full blur-3xl"
                            style={{ backgroundColor: `${primaryColor}22` }}
                        />

                        {logoUrl ? (
                            <motion.img
                                whileHover={{ scale: 1.05, rotate: 1.5 }}
                                transition={{ type: 'spring', stiffness: 220, damping: 15 }}
                                src={logoUrl}
                                alt={businessName}
                                className="relative z-10 h-full w-full object-contain drop-shadow-[0_24px_45px_rgba(17,24,39,0.18)]"
                            />
                        ) : (
                            <motion.span
                                whileHover={{ scale: 1.05, rotate: 1.5 }}
                                transition={{ type: 'spring', stiffness: 220, damping: 15 }}
                                className="relative z-10 text-5xl font-black uppercase drop-shadow-[0_24px_45px_rgba(17,24,39,0.18)]"
                                style={{ color: primaryColor }}
                            >
                                {businessName.charAt(0)}
                            </motion.span>
                        )}
                    </motion.div>

                    <h1 className="max-w-xs text-3xl font-black uppercase italic leading-[0.86] tracking-tighter text-[#111827]">
                        Bienvenido
                    </h1>

                    <p className="mt-3 max-w-[280px] text-[10px] font-black uppercase leading-relaxed tracking-[0.2em] text-[#6B7280]">
                        Prepárate para jugar y descubrir tu premio
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.36, ease: 'easeOut' }}
                    className="mb-5 overflow-hidden rounded-[2.6rem] border border-white/70 bg-white p-1.5 shadow-[0_32px_90px_rgba(17,24,39,0.14)]"
                    style={{
                        boxShadow: `0 32px 90px rgba(17,24,39,0.14), 0 22px 55px ${primaryColor}18`
                    }}
                >
                    <div className="relative overflow-hidden rounded-[2.3rem] bg-white">
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#111827]">
                            {activeGame.image_url ? (
                                <motion.img
                                    src={activeGame.image_url}
                                    alt={activeGame.name}
                                    initial={{ scale: 1.06 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.7, ease: 'easeOut' }}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-[#F3F4F6]">
                                    <Trophy className="h-14 w-14 text-[#CBD5E1]" />
                                </div>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />

                            <div className="absolute left-4 top-4">
                                <div
                                    className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.22em] text-white shadow-[0_12px_30px_rgba(0,0,0,0.24)] backdrop-blur-xl"
                                    style={{
                                        background: `linear-gradient(90deg, ${primaryColor}CC, ${secondaryColor}CC)`
                                    }}
                                >
                                    <Sparkles className="h-3 w-3 text-white" />
                                    Juego activo
                                </div>
                            </div>

                            <div className="absolute right-4 top-4">
                                <span className="flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.18em] text-white shadow-[0_12px_30px_rgba(0,0,0,0.22)] backdrop-blur-xl">
                                    <span
                                        className="h-2 w-2 rounded-full"
                                        style={{
                                            backgroundColor: currentDiff.color,
                                            boxShadow: `0 0 12px ${currentDiff.color}`
                                        }}
                                    />
                                    {currentDiff.label}
                                </span>
                            </div>

                            <div className="absolute bottom-5 left-5 right-5">
                                <div className="mb-2 flex items-center gap-2">
                                    <Trophy className="h-4 w-4 text-[#FBBF24] drop-shadow-[0_0_8px_rgba(251,191,36,0.55)]" />
                                    <span className="text-[9px] font-black uppercase tracking-[0.24em] text-white/70">
                                        Dinámica disponible
                                    </span>
                                </div>

                                <h2 className="break-words text-3xl font-black uppercase italic leading-[0.86] tracking-tighter text-white drop-shadow-[0_16px_36px_rgba(0,0,0,0.42)]">
                                    {activeGame.name}
                                </h2>
                            </div>
                        </div>

                        <div className="p-5">
                            <p className="text-sm font-bold italic leading-relaxed text-[#6B7280]">
                                {activeGame.description}
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut', delay: 0.05 }}
                    className="mb-5 grid grid-cols-2 gap-3"
                >
                    <div className="rounded-[1.7rem] border border-[#E5E7EB] bg-white/80 p-4 shadow-[0_16px_35px_rgba(17,24,39,0.04)] backdrop-blur-xl">
                        <div className="mb-2 flex items-center gap-2">
                            <Gift className="h-4 w-4" style={{ color: primaryColor }} />
                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#9CA3AF]">
                                Premios
                            </span>
                        </div>

                        <p className="text-2xl font-black italic leading-none text-[#111827]">
                            {prizesCount ?? 0}
                        </p>
                    </div>

                    <div className="rounded-[1.7rem] border border-[#E5E7EB] bg-white/80 p-4 shadow-[0_16px_35px_rgba(17,24,39,0.04)] backdrop-blur-xl">
                        <div className="mb-2 flex items-center gap-2">
                            {isSupabaseConnected === false ? (
                                <WifiOff className="h-4 w-4 text-[#DC2626]" />
                            ) : (
                                <Wifi className="h-4 w-4 text-[#16A34A]" />
                            )}
                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#9CA3AF]">
                                Sistema
                            </span>
                        </div>

                        <p className={`text-xs font-black uppercase leading-none ${isSupabaseConnected === false ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
                            {isSupabaseConnected === false ? 'Offline' : 'Activo'}
                        </p>
                    </div>
                </motion.div>

                <div className="mt-auto space-y-4 pb-3">
                    <AnimatePresence mode="wait">
                        {systemError ? (
                            <motion.div
                                key="error"
                                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                                transition={{ duration: 0.2 }}
                                className="flex items-center gap-3 rounded-[1.5rem] border border-[#FCA5A5] bg-[#FEF2F2] p-4 text-[#DC2626]"
                            >
                                <AlertTriangle className="h-4 w-4 shrink-0" />
                                <p className="text-[9px] font-black uppercase leading-relaxed tracking-[0.16em]">
                                    {systemError}
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="verified"
                                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                                transition={{ duration: 0.2 }}
                                className="flex items-center justify-center gap-2 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3"
                            >
                                <ShieldCheck className="h-4 w-4 text-[#16A34A] drop-shadow-[0_0_8px_rgba(22,163,74,0.25)]" />
                                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#16A34A]">
                                    Usuario verificado
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.button
                        whileHover={isSystemReady ? { scale: 1.018, y: -2 } : {}}
                        whileTap={isSystemReady ? { scale: 0.965 } : {}}
                        onClick={onPlay}
                        disabled={!isSystemReady}
                        className="group relative flex h-16 w-full items-center justify-center gap-3 overflow-hidden rounded-full border-none px-6 text-white shadow-[0_22px_55px_rgba(249,115,22,0.34)] transition-all duration-300 disabled:cursor-not-allowed disabled:grayscale disabled:opacity-35"
                        style={{
                            background: isSystemReady
                                ? `linear-gradient(90deg, ${primaryColor}, #EA580C, ${secondaryColor})`
                                : '#CBD5E1',
                            boxShadow: isSystemReady ? `0 22px 55px ${primaryColor}34` : 'none'
                        }}
                    >
                        <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />

                        <span className="relative z-10 flex items-center justify-center gap-3">
                            <Zap className="h-5 w-5 fill-yellow-300 text-yellow-300 drop-shadow-[0_0_10px_rgba(253,224,71,0.55)]" />
                            <span className="text-base font-black uppercase italic tracking-[0.18em] text-white">
                                ¡Jugar ahora!
                            </span>
                        </span>
                    </motion.button>
                </div>
            </motion.div>
        </div>
    )
}

export default WelcomeScreen