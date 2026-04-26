import React from 'react'
import { motion } from 'framer-motion'
import { XCircle, RotateCcw, AlertCircle, Home } from 'lucide-react'

interface Props {
    onClose: () => void
    primaryColor: string
    secondaryColor?: string
}

export const ResultLostScreen: React.FC<Props> = ({ onClose, primaryColor, secondaryColor }) => {
    const effectiveSecondary = secondaryColor || primaryColor

    return (
        <div className="absolute inset-0 flex flex-col w-full h-full overflow-y-auto overflow-x-hidden bg-white custom-scrollbar">
            <div className="flex flex-col items-center px-6 py-10 w-full min-h-full">

                <motion.div
                    initial={{ scale: 0, rotate: 180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="relative mb-8 mt-4"
                >
                    <div
                        className="absolute inset-0 blur-[50px] opacity-20"
                        style={{ backgroundColor: '#EF4444' }}
                    />
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="relative flex h-24 w-24 items-center justify-center rounded-[2.5rem] border-4 bg-white shadow-xl"
                        style={{ borderColor: '#FEE2E2' }}
                    >
                        <XCircle className="w-12 h-12 text-red-500" />
                    </motion.div>
                </motion.div>

                <div className="text-center mb-8">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-black italic uppercase tracking-tighter leading-none text-gray-900"
                    >
                        ¡Casi lo<br /><span className="text-red-500">Logras!</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mt-3"
                    >
                        No te rindas, la suerte cambia pronto
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="w-full max-w-sm rounded-[3rem] border-2 p-1.5 shadow-2xl mb-10"
                    style={{
                        borderColor: 'rgba(0,0,0,0.03)',
                        backgroundColor: '#fff',
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.08)'
                    }}
                >
                    <div className="rounded-[2.8rem] px-6 py-10 relative overflow-hidden text-center bg-gray-50">
                        <div className="absolute inset-0 opacity-[0.03]"
                            style={{ backgroundImage: `radial-gradient(circle at top right, ${primaryColor}, transparent 70%)` }} />

                        <div className="relative z-10 flex flex-col items-center">
                            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                                <RotateCcw className="w-5 h-5 text-gray-300" />
                            </div>
                            <p className="text-gray-400 text-[9px] font-black uppercase tracking-[0.4em] mb-2">Resultado</p>
                            <h3 className="text-gray-900 text-3xl font-black italic uppercase tracking-tighter leading-none">
                                Intenta de<br />Nuevo
                            </h3>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="w-full max-w-sm mt-auto pb-10"
                >
                    <button
                        onClick={onClose}
                        className="w-full h-16 sm:h-20 rounded-3xl font-black uppercase italic tracking-[0.2em] text-white shadow-xl transition-all active:scale-95 border-none cursor-pointer text-base flex items-center justify-center gap-3"
                        style={{
                            background: `linear-gradient(135deg, ${primaryColor} 0%, ${effectiveSecondary} 100%)`,
                        }}
                    >
                        <Home size={20} />
                        <span>Terminar</span>
                    </button>

                    <div className="flex items-center justify-center gap-3 mt-6">
                        <AlertCircle size={14} className="text-gray-300" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">
                            Gracias por jugar con nosotros
                        </span>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default ResultLostScreen