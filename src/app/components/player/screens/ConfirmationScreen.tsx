import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Fuel, Sparkles, ShieldCheck } from 'lucide-react'

interface Props {
    businessName: string
    primaryColor: string
    secondaryColor: string
    onRestart: () => void
}

const ConfirmationScreen: React.FC<Props> = ({
    businessName,
    primaryColor,
    secondaryColor,
    onRestart
}) => {
    return (
        <div className="absolute inset-0 flex flex-col w-full h-full overflow-y-auto overflow-x-hidden bg-white custom-scrollbar">
            <div className="flex flex-col items-center px-6 py-10 w-full min-h-full">

                <motion.div
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="relative mb-8 mt-4"
                >
                    <div
                        className="absolute inset-0 blur-[60px] opacity-20 rounded-full"
                        style={{ backgroundColor: primaryColor }}
                    />
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="relative flex h-28 w-28 items-center justify-center rounded-[2.8rem] border-4 bg-white shadow-2xl"
                        style={{ borderColor: '#ecfdf5' }}
                    >
                        <ShieldCheck className="w-14 h-14" style={{ color: primaryColor }} />
                        <motion.div
                            animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute -top-2 -right-2"
                        >
                            <Sparkles className="w-6 h-6 text-amber-400" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                <div className="text-center mb-8">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl sm:text-6xl font-black italic uppercase tracking-tighter leading-[0.85] text-gray-900"
                    >
                        ¡TODO<br /><span style={{ color: primaryColor }}>LISTO!</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mt-4"
                    >
                        Tu recompensa ha sido vinculada
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="w-full max-w-sm rounded-[3rem] border-2 p-1.5 shadow-2xl mb-10"
                    style={{
                        borderColor: 'rgba(0,0,0,0.03)',
                        backgroundColor: '#fff',
                        boxShadow: '0 30px 60px -12px rgba(0,0,0,0.12)'
                    }}
                >
                    <div className="rounded-[2.8rem] px-8 py-10 relative overflow-hidden text-center bg-gray-50/50">
                        <div
                            className="absolute inset-0 opacity-[0.05]"
                            style={{ backgroundImage: `radial-gradient(circle at top right, ${primaryColor}, transparent 70%)` }}
                        />

                        <div className="relative z-10">
                            <p className="text-gray-400 text-[9px] font-black uppercase tracking-[0.4em] mb-4">
                                Notificación de {businessName}
                            </p>
                            <p className="text-gray-700 text-xs font-bold leading-relaxed px-2">
                                Hemos guardado los detalles de tu canje de forma segura. Podrás consultar este y otros premios en tu historial de usuario cada vez que inicies sesión.
                            </p>
                        </div>

                        <div className="mt-8 flex justify-center gap-2 opacity-10">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="h-1 w-4 rounded-full bg-gray-900" />
                            ))}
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
                        onClick={onRestart}
                        className="w-full h-16 sm:h-20 rounded-3xl font-black uppercase italic tracking-[0.2em] text-white shadow-xl transition-all active:scale-95 border-none cursor-pointer text-base relative group overflow-hidden"
                        style={{
                            background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                        }}
                    >
                        <motion.div
                            className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"
                        />
                        <div className="relative z-10 flex items-center justify-center gap-3">
                            <ArrowLeft size={20} strokeWidth={3} />
                            <span>Finalizar</span>
                        </div>
                    </button>

                    <div className="mt-8 flex flex-col items-center gap-2 opacity-20">
                        <Fuel size={14} className="text-gray-900" />
                        <p className="text-[8px] font-black uppercase tracking-[0.5em] text-gray-900">
                            Validación Oficial {businessName}
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default ConfirmationScreen