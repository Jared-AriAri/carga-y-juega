import React from 'react'
import { motion } from 'framer-motion'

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
    return (
        <div className="absolute inset-0 flex flex-col overflow-y-auto overflow-x-hidden bg-white custom-scrollbar">
            <div className="flex flex-col items-center px-6 py-10 w-full">

                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="relative mb-8 mt-2"
                >
                    <div
                        className="absolute inset-0 blur-[50px] opacity-30"
                        style={{ backgroundColor: primaryColor }}
                    />
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="relative flex h-24 w-24 items-center justify-center rounded-[2.5rem] border-4 bg-white shadow-xl"
                        style={{ borderColor: primaryColor }}
                    >
                        <span className="text-5xl">🏆</span>
                    </motion.div>
                </motion.div>

                <div className="text-center mb-8">
                    <h2 className="text-5xl font-black italic uppercase tracking-tighter leading-none text-gray-900">
                        ¡Victoria!
                    </h2>
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mt-3">
                        {playerName}, el éxito es tuyo
                    </p>
                </div>

                <div
                    className="w-full max-w-sm rounded-[3rem] border-2 p-1.5 shadow-2xl mb-8"
                    style={{
                        borderColor: 'rgba(0,0,0,0.05)',
                        backgroundColor: '#fff',
                        boxShadow: `0 30px 60px -15px ${primaryColor}25`
                    }}
                >
                    <div
                        className="rounded-[2.8rem] px-6 py-12 relative overflow-hidden text-center"
                        style={{
                            background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`
                        }}
                    >
                        <div className="absolute inset-0 opacity-10"
                            style={{ backgroundImage: 'radial-gradient(circle at top right, white, transparent 70%)' }} />

                        <div className="relative z-10">
                            <p className="text-white/70 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Has ganado:</p>
                            <h3 className="text-white text-4xl font-black italic uppercase tracking-tighter leading-none drop-shadow-xl">
                                {prizeName}
                            </h3>
                        </div>

                        <div className="mt-8 flex justify-center gap-2">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="h-1.5 w-6 rounded-full bg-white/30" />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="w-full max-w-sm flex flex-col gap-6 pb-10">
                    <button
                        onClick={onContinue}
                        className="w-full h-16 rounded-3xl font-black uppercase italic tracking-[0.2em] text-white shadow-xl transition-all active:scale-95 border-none cursor-pointer text-base"
                        style={{
                            background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                            boxShadow: `0 15px 30px ${primaryColor}40`
                        }}
                    >
                        Revelar mi código
                    </button>

                    <div className="flex items-center justify-center gap-2 opacity-30">
                        <div className="h-1.5 w-1.5 rounded-full bg-gray-900" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-900">
                            Válido por tiempo limitado
                        </span>
                        <div className="h-1.5 w-1.5 rounded-full bg-gray-900" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ResultWonScreen