import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, Sparkles, Gift, ArrowRight, Clock3, BadgeCheck } from 'lucide-react'

interface Props {
    playerName: string
    prizeName: string
    primaryColor: string
    secondaryColor: string
    onContinue: () => void
}

const ResultWonScreen: React.FC<Props> = ({
    playerName,
    prizeName,
    primaryColor,
    secondaryColor,
    onContinue,
}) => {
    const particles = [
        { left: '12%', top: '16%', size: 5, delay: 0 },
        { left: '82%', top: '12%', size: 4, delay: 0.25 },
        { left: '18%', top: '48%', size: 4, delay: 0.45 },
        { left: '88%', top: '42%', size: 6, delay: 0.15 },
        { left: '24%', top: '78%', size: 5, delay: 0.35 },
        { left: '76%', top: '82%', size: 4, delay: 0.55 },
        { left: '50%', top: '10%', size: 3, delay: 0.2 },
        { left: '44%', top: '90%', size: 4, delay: 0.4 }
    ]

    return (
        <div className="absolute inset-0 flex flex-col overflow-y-auto overflow-x-hidden bg-[#F8FAFC] custom-scrollbar">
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

                {particles.map((particle, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 8, scale: 0.6 }}
                        animate={{ opacity: [0, 1, 0], y: [-4, -18, -32], scale: [0.6, 1, 0.8] }}
                        transition={{
                            duration: 2.8,
                            repeat: Infinity,
                            repeatDelay: 1.1,
                            delay: particle.delay,
                            ease: 'easeInOut'
                        }}
                        className="absolute rounded-full"
                        style={{
                            left: particle.left,
                            top: particle.top,
                            width: particle.size,
                            height: particle.size,
                            backgroundColor: primaryColor,
                            boxShadow: `0 0 16px ${primaryColor}`
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 flex min-h-full w-full flex-col items-center px-6 py-8 sm:py-10">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, ease: 'easeOut' }}
                    className="flex w-full max-w-sm flex-col items-center text-center"
                >
                    <motion.div
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 170, damping: 13 }}
                        className="relative mb-7 mt-2 flex h-32 w-32 items-center justify-center"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.14, 1], opacity: [0.22, 0.38, 0.22] }}
                            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute inset-0 rounded-[2.8rem] blur-[55px]"
                            style={{ backgroundColor: primaryColor }}
                        />

                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
                            className="relative flex h-28 w-28 items-center justify-center rounded-[2.7rem] border bg-white shadow-[0_28px_80px_rgba(17,24,39,0.14)]"
                            style={{
                                borderColor: `${primaryColor}45`,
                                boxShadow: `0 28px 80px rgba(17,24,39,0.14), 0 0 0 8px ${primaryColor}12`
                            }}
                        >
                            <div
                                className="absolute inset-0 rounded-[2.7rem]"
                                style={{
                                    background: `radial-gradient(circle at top left, ${primaryColor}20, transparent 52%), radial-gradient(circle at bottom right, ${secondaryColor}18, transparent 48%)`
                                }}
                            />

                            <Trophy className="relative z-10 h-14 w-14 text-[#FBBF24] drop-shadow-[0_0_18px_rgba(251,191,36,0.55)]" strokeWidth={2.6} />
                        </motion.div>

                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                            className="absolute -inset-5"
                        >
                            <Sparkles className="absolute left-0 top-5 h-5 w-5 text-[#FBBF24] drop-shadow-[0_0_10px_rgba(251,191,36,0.55)]" />
                            <Sparkles className="absolute bottom-4 right-0 h-4 w-4 text-[#F97316] drop-shadow-[0_0_10px_rgba(249,115,22,0.45)]" />
                        </motion.div>
                    </motion.div>

                    <div className="mb-7 text-center">
                        <div className="mb-4 flex justify-center">
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-white/80 px-4 py-2 shadow-[0_14px_35px_rgba(17,24,39,0.06)] backdrop-blur-xl">
                                <BadgeCheck className="h-4 w-4" style={{ color: primaryColor }} />
                                <span className="text-[9px] font-black uppercase tracking-[0.24em]" style={{ color: primaryColor }}>
                                    Resultado confirmado
                                </span>
                            </div>
                        </div>

                        <h2 className="text-5xl font-black uppercase italic leading-[0.78] tracking-tighter text-[#111827] sm:text-6xl">
                            ¡Victoria!
                        </h2>

                        <p className="mx-auto mt-5 max-w-[280px] text-[10px] font-black uppercase leading-relaxed tracking-[0.2em] text-[#6B7280]">
                            {playerName}, el éxito es tuyo
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 22, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.36, ease: 'easeOut', delay: 0.04 }}
                        className="mb-7 w-full rounded-[3rem] border border-white/70 bg-white p-1.5 shadow-[0_32px_90px_rgba(17,24,39,0.14)]"
                        style={{
                            boxShadow: `0 32px 90px rgba(17,24,39,0.14), 0 22px 55px ${primaryColor}24`
                        }}
                    >
                        <div
                            className="relative overflow-hidden rounded-[2.7rem] px-6 py-10 text-center"
                            style={{
                                background: `linear-gradient(135deg, ${primaryColor} 0%, #EA580C 48%, ${secondaryColor} 100%)`
                            }}
                        >
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,white,transparent_58%),radial-gradient(circle_at_bottom_left,white,transparent_50%)]" />

                            <motion.div
                                animate={{ x: ['-130%', '130%'] }}
                                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
                                className="absolute inset-y-0 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                            />

                            <div className="relative z-10">
                                <div className="mb-5 flex justify-center">
                                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 backdrop-blur-xl">
                                        <Gift className="h-4 w-4 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.55)]" />
                                        <span className="text-[9px] font-black uppercase tracking-[0.28em] text-white/80">
                                            Has ganado
                                        </span>
                                    </div>
                                </div>

                                <h3 className="mx-auto max-w-[280px] break-words text-3xl font-black uppercase italic leading-[0.88] tracking-tighter text-white drop-shadow-[0_18px_38px_rgba(0,0,0,0.32)] sm:text-4xl">
                                    {prizeName}
                                </h3>
                            </div>

                            <div className="relative z-10 mt-8 flex justify-center gap-2">
                                {[...Array(5)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, scaleX: 0 }}
                                        animate={{ opacity: 1, scaleX: 1 }}
                                        transition={{ duration: 0.28, delay: 0.12 + i * 0.06 }}
                                        className="h-1.5 w-7 rounded-full bg-white/35"
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut', delay: 0.08 }}
                        className="w-full space-y-5 pb-8"
                    >
                        <motion.button
                            whileHover={{ scale: 1.018, y: -2 }}
                            whileTap={{ scale: 0.965 }}
                            onClick={onContinue}
                            className="group relative flex h-16 w-full items-center justify-center gap-3 overflow-hidden rounded-full border-none px-6 text-white shadow-[0_22px_55px_rgba(249,115,22,0.34)] transition-all"
                            style={{
                                background: `linear-gradient(90deg, ${primaryColor}, #EA580C, ${secondaryColor})`,
                                boxShadow: `0 22px 55px ${primaryColor}34`
                            }}
                        >
                            <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />

                            <span className="relative z-10 flex items-center justify-center gap-3">
                                <span className="text-sm font-black uppercase italic tracking-[0.18em] text-white sm:text-base">
                                    Revelar mi código
                                </span>
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </span>
                        </motion.button>

                        <div className="flex items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white/75 px-4 py-3 shadow-[0_16px_35px_rgba(17,24,39,0.04)] backdrop-blur-xl">
                            <Clock3 className="h-3.5 w-3.5 text-[#9CA3AF]" />
                            <span className="text-[9px] font-black uppercase tracking-[0.18em] text-[#9CA3AF]">
                                Válido por tiempo limitado
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}

export default ResultWonScreen