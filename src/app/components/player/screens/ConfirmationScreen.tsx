import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Fuel, Sparkles, ShieldCheck, CheckCircle2, Bell } from 'lucide-react'

interface Props {
    businessName: string
    primaryColor: string
    secondaryColor: string
    onRestart: () => void
}

const ConfirmationScreen: React.FC<Props> = ({
    primaryColor,
    secondaryColor,
    onRestart
}) => {
    const particles = useMemo(() => [
        { left: '10%', top: '15%', size: 4, delay: 0 },
        { left: '85%', top: '10%', size: 3, delay: 0.5 },
        { left: '20%', top: '50%', size: 3, delay: 1 },
        { left: '90%', top: '40%', size: 5, delay: 0.2 },
        { left: '25%', top: '80%', size: 4, delay: 0.7 },
        { left: '75%', top: '85%', size: 3, delay: 1.2 }
    ], [])

    return (
        <div className="absolute inset-0 flex flex-col overflow-y-auto overflow-x-hidden bg-[#F8FAFC] select-none">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                    className="absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl opacity-20"
                    style={{ backgroundColor: primaryColor }}
                />
                <div
                    className="absolute -bottom-20 right-[-4rem] h-64 w-64 rounded-full blur-3xl opacity-10"
                    style={{ backgroundColor: secondaryColor }}
                />

                {particles.map((p, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: [0, 0.7, 0], y: -30 }}
                        transition={{ duration: 3, repeat: Infinity, delay: p.delay, ease: "linear" }}
                        className="absolute rounded-full will-change-transform"
                        style={{ left: p.left, top: p.top, width: p.size, height: p.size, backgroundColor: primaryColor }}
                    />
                ))}
            </div>

            <div className="relative z-10 flex flex-col items-center px-5 py-6 min-h-full justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex w-full max-w-[340px] flex-col items-center text-center"
                >
                    <div className="relative mb-5">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 rounded-full blur-2xl opacity-30"
                            style={{ backgroundColor: primaryColor }}
                        />

                        <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="relative flex h-20 w-20 items-center justify-center rounded-[2rem] bg-white shadow-xl border"
                            style={{ borderColor: `${primaryColor}30` }}
                        >
                            <ShieldCheck className="h-10 w-10" style={{ color: primaryColor }} strokeWidth={2.5} />
                        </motion.div>

                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-3 pointer-events-none"
                        >
                            <Sparkles className="absolute left-0 top-0 h-4 w-4 text-[#FBBF24]" />
                            <Sparkles className="absolute bottom-0 right-0 h-4 w-4 text-[#F97316]" />
                        </motion.div>
                    </div>

                    <div className="mb-5">
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-white/80 px-3 py-1 shadow-sm backdrop-blur-md mb-3">
                            <CheckCircle2 className="h-3 w-3 text-[#16A34A]" />
                            <span className="text-[8px] font-black uppercase tracking-widest text-[#16A34A]">
                                Recompensa vinculada
                            </span>
                        </div>

                        <h2 className="text-4xl font-black uppercase italic tracking-tighter text-[#111827] leading-[0.9]">
                            ¡Todo <br />
                            <span style={{ color: primaryColor }}>listo!</span>
                        </h2>

                        <p className="mt-3 text-[9px] font-black uppercase tracking-[0.15em] text-[#6B7280] px-4">
                            Tu premio está guardado en tu historial
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-6 w-full rounded-[2rem] p-1 bg-white shadow-md border border-gray-100"
                    >
                        <div className="relative overflow-hidden rounded-[1.8rem] px-4 py-6 bg-white">
                            <div
                                className="absolute inset-0 opacity-5"
                                style={{
                                    background: `radial-gradient(circle at top right, ${primaryColor}, transparent), radial-gradient(circle at bottom left, ${secondaryColor}, transparent)`
                                }}
                            />

                            <div className="relative z-10 flex flex-col items-center">
                                <div
                                    className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl"
                                    style={{ backgroundColor: `${primaryColor}10` }}
                                >
                                    <Bell className="h-4 w-4" style={{ color: primaryColor }} />
                                </div>
                                <h3 className="text-lg font-black uppercase italic text-[#111827] tracking-widest mb-2">Notificación</h3>
                                <p className="text-[10px] font-bold italic text-[#6B7280] leading-relaxed px-2">
                                    Guardamos los detalles de tu canje. Consúltalos en tu historial de usuario al iniciar sesión.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="w-full space-y-3">
                        <motion.button
                            whileTap={{ scale: 0.96 }}
                            onClick={onRestart}
                            className="relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full text-white font-black uppercase italic tracking-widest transition-transform shadow-lg active:shadow-inner"
                            style={{
                                background: `linear-gradient(90deg, ${primaryColor}, #EA580C, ${secondaryColor})`,
                            }}
                        >
                            <ArrowLeft className="h-4 w-4" strokeWidth={3} />
                            <span className="text-xs">Finalizar</span>
                        </motion.button>

                        <div className="flex items-center justify-center gap-1.5 py-1">
                            <Fuel className="h-3 w-3 text-[#9CA3AF]" />
                            <span className="text-[7px] font-bold uppercase tracking-widest text-[#9CA3AF]">
                                Validación Oficial
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default ConfirmationScreen