import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { XCircle, RotateCcw, AlertCircle, Home, Sparkles } from 'lucide-react'

interface Props {
    onClose: () => void
    primaryColor: string
    secondaryColor?: string
}

export const ResultLostScreen: React.FC<Props> = ({ onClose, primaryColor, secondaryColor }) => {
    const effectiveSecondary = secondaryColor || primaryColor

    const particles = useMemo(() => [
        { left: '14%', top: '18%', size: 4, delay: 0 },
        { left: '82%', top: '15%', size: 3, delay: 0.5 },
        { left: '18%', top: '55%', size: 3, delay: 1 },
        { left: '86%', top: '48%', size: 5, delay: 0.2 },
        { left: '26%', top: '82%', size: 4, delay: 0.7 },
        { left: '74%', top: '86%', size: 3, delay: 1.2 }
    ], [])

    return (
        <div className="absolute inset-0 flex flex-col overflow-y-auto overflow-x-hidden bg-[#F8FAFC] select-none">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                    className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl opacity-20 bg-red-500"
                />
                <div
                    className="absolute -bottom-24 right-[-4rem] h-64 w-64 rounded-full blur-3xl opacity-10"
                    style={{ backgroundColor: effectiveSecondary }}
                />

                {particles.map((particle, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: [0, 0.7, 0], y: -30 }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: particle.delay,
                            ease: "linear"
                        }}
                        className="absolute rounded-full bg-red-400 will-change-transform"
                        style={{
                            left: particle.left,
                            top: particle.top,
                            width: particle.size,
                            height: particle.size,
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
                            className="absolute inset-0 rounded-full blur-2xl opacity-20 bg-red-500"
                        />

                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-xl border border-red-100"
                        >
                            <XCircle className="h-12 w-12 text-red-500" strokeWidth={2.5} />
                        </motion.div>

                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-4 pointer-events-none"
                        >
                            <Sparkles className="absolute left-0 top-0 h-5 w-5 text-red-300" />
                            <Sparkles className="absolute bottom-0 right-0 h-4 w-4 text-orange-400" />
                        </motion.div>
                    </div>

                    <div className="mb-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur-md mb-4">
                            <RotateCcw className="h-3.5 w-3.5 text-red-500" />
                            <span className="text-[9px] font-black uppercase tracking-widest text-red-500">
                                Resultado registrado
                            </span>
                        </div>

                        <h2 className="text-5xl font-black uppercase italic tracking-tighter text-[#111827] leading-none">
                            Casi lo <br />
                            <span className="text-red-500">logras</span>
                        </h2>

                        <p className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#6B7280]">
                            No te rindas, intenta luego
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-8 w-full rounded-[2.5rem] p-1 bg-white shadow-lg border border-gray-100"
                    >
                        <div className="relative overflow-hidden rounded-[2.3rem] px-4 py-10 bg-white">
                            <div
                                className="absolute inset-0 opacity-5"
                                style={{
                                    background: `radial-gradient(circle at top right, #EF4444, transparent), radial-gradient(circle at bottom left, ${primaryColor}, transparent)`
                                }}
                            />

                            <div className="relative z-10 flex flex-col items-center">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100">
                                    <RotateCcw className="h-5 w-5 text-gray-400" />
                                </div>
                                <h3 className="text-2xl font-black uppercase italic tracking-tighter text-[#111827]">
                                    Intenta de <span className="text-red-500">nuevo</span>
                                </h3>
                                <p className="mt-3 text-[11px] font-bold italic text-[#6B7280] leading-relaxed px-4">
                                    Esta vez no hubo premio, pero tu participación quedó guardada.
                                </p>
                            </div>

                            <motion.div
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/5 to-transparent -skew-x-12"
                            />
                        </div>
                    </motion.div>

                    <div className="w-full space-y-4">
                        <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={onClose}
                            className="relative flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full text-white font-black uppercase italic tracking-widest transition-transform will-change-transform shadow-lg"
                            style={{
                                background: `linear-gradient(90deg, ${primaryColor}, #EA580C, ${effectiveSecondary})`,
                            }}
                        >
                            <Home className="h-4 w-4" />
                            <span className="text-sm">Terminar</span>
                        </motion.button>

                        <div className="flex items-center justify-center gap-2 py-1">
                            <AlertCircle className="h-3 w-3 text-[#9CA3AF]" />
                            <span className="text-[8px] font-bold uppercase tracking-widest text-[#9CA3AF]">
                                Gracias por participar
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default ResultLostScreen;