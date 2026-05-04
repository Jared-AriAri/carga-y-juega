import React, { useMemo } from 'react'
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
    const particles = useMemo(() => [
        { left: '12%', top: '16%', size: 4, delay: 0 },
        { left: '82%', top: '12%', size: 3, delay: 0.5 },
        { left: '18%', top: '48%', size: 3, delay: 1 },
        { left: '88%', top: '42%', size: 5, delay: 0.2 },
        { left: '24%', top: '78%', size: 4, delay: 0.7 },
        { left: '76%', top: '82%', size: 3, delay: 1.2 }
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

                {particles.map((particle, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: [0, 0.8, 0], y: -40 }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: particle.delay,
                            ease: "linear"
                        }}
                        className="absolute rounded-full will-change-transform"
                        style={{
                            left: particle.left,
                            top: particle.top,
                            width: particle.size,
                            height: particle.size,
                            backgroundColor: primaryColor,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 flex flex-col items-center px-6 py-8 min-h-full justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex w-full max-w-sm flex-col items-center text-center"
                >
                    <div className="relative mb-6">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 rounded-full blur-2xl opacity-30"
                            style={{ backgroundColor: primaryColor }}
                        />

                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-xl border"
                            style={{ borderColor: `${primaryColor}30` }}
                        >
                            <Trophy className="h-12 w-12 text-[#FBBF24]" strokeWidth={2.5} />
                        </motion.div>

                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-4 pointer-events-none"
                        >
                            <Sparkles className="absolute left-0 top-0 h-5 w-5 text-[#FBBF24]" />
                            <Sparkles className="absolute bottom-0 right-0 h-4 w-4 text-[#F97316]" />
                        </motion.div>
                    </div>

                    <div className="mb-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur-md mb-4">
                            <BadgeCheck className="h-3.5 w-3.5" style={{ color: primaryColor }} />
                            <span className="text-[9px] font-black uppercase tracking-widest text-[#111827]">
                                Resultado verificado
                            </span>
                        </div>

                        <h2 className="text-5xl font-black uppercase italic tracking-tighter text-[#111827] leading-none">
                            ¡Victoria!
                        </h2>

                        <p className="mt-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#6B7280]">
                            {playerName}, lo lograste
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-8 w-full rounded-[2.5rem] p-1 bg-white shadow-lg border border-gray-100"
                    >
                        <div
                            className="relative overflow-hidden rounded-[2.3rem] px-4 py-10"
                            style={{
                                background: `linear-gradient(135deg, ${primaryColor}, #EA580C)`
                            }}
                        >
                            <div className="relative z-10">
                                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/70 block mb-2">
                                    Tu Premio
                                </span>
                                <h3 className="text-3xl font-black uppercase italic leading-tight tracking-tighter text-white px-2">
                                    {prizeName}
                                </h3>
                            </div>

                            <motion.div
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                            />
                        </div>
                    </motion.div>

                    <div className="w-full space-y-4">
                        <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={onContinue}
                            className="relative flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full text-white font-black uppercase italic tracking-widest transition-transform will-change-transform shadow-lg"
                            style={{
                                background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                            }}
                        >
                            <span className="text-sm">Revelar mi código</span>
                            <ArrowRight className="h-4 w-4" />
                        </motion.button>

                        <div className="flex items-center justify-center gap-2 py-1">
                            <Clock3 className="h-3 w-3 text-[#9CA3AF]" />
                            <span className="text-[8px] font-bold uppercase tracking-widest text-[#9CA3AF]">
                                Reclama antes de que expire
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default ResultWonScreen