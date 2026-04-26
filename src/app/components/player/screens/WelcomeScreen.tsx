import React from 'react'
import { Fuel, Zap, AlertTriangle, ShieldCheck } from 'lucide-react'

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
    isSupabaseConnected
}) => {
    const textColor = '#111111'
    const surfaceColor = '#FFFFFF'
    const borderColor = 'rgba(0,0,0,0.08)'

    const isSystemReady = canPlay

    const getSystemError = () => {
        if (!canPlay) return blockedMessage || 'ACCESO RESTRINGIDO'
        return null
    }

    const systemError = getSystemError()

    const difficultyLabels = {
        facil: { label: 'Principiante', color: '#10b981' },
        media: { label: 'Intermedio', color: '#f59e0b' },
        dificil: { label: 'Experto', color: '#ef4444' }
    }

    const currentDiff = difficultyLabels[activeGame.difficulty || 'media']

    return (
        <div className="flex-1 flex flex-col w-full max-w-md mx-auto px-6 py-4 overflow-y-auto">
            <div className="flex flex-col items-center text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-md border border-gray-100 mb-3">
                    <Fuel className="w-8 h-8 text-[#006847]" />
                </div>
                <h1 className="text-2xl font-black italic uppercase tracking-tighter leading-none" style={{ color: textColor }}>
                    {businessName}
                </h1>
            </div>

            <div
                className="relative rounded-[2rem] overflow-hidden border shadow-xl mb-6 flex flex-col"
                style={{ backgroundColor: surfaceColor, borderColor }}
            >
                <div className="aspect-video relative overflow-hidden">
                    <img
                        src={activeGame.image_url}
                        alt={activeGame.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

                    <div className="absolute top-3 right-3">
                        <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[8px] font-black uppercase tracking-widest text-white flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: currentDiff.color }} />
                            {currentDiff.label}
                        </span>
                    </div>

                    <div className="absolute bottom-3 left-5">
                        <h2 className="text-xl font-black text-white uppercase italic tracking-tighter">
                            {activeGame.name}
                        </h2>
                    </div>
                </div>

                <div className="p-5">
                    <p className="text-xs font-medium leading-relaxed opacity-70" style={{ color: textColor }}>
                        {activeGame.description}
                    </p>
                </div>
            </div>

            <div className="mt-auto space-y-4 pb-4">
                {systemError ? (
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <p className="text-[9px] font-black uppercase tracking-widest">
                            {systemError}
                        </p>
                    </div>
                ) : (
                    <div className="flex items-center gap-2 justify-center">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Socio Verificado</span>
                    </div>
                )}

                <button
                    onClick={onPlay}
                    disabled={!isSystemReady}
                    className="w-full h-16 rounded-[1.2rem] font-black uppercase italic tracking-[0.15em] text-white shadow-xl transition-all duration-300 enabled:hover:scale-[1.02] enabled:active:scale-95 disabled:opacity-20 disabled:grayscale flex items-center justify-center gap-2 border-none cursor-pointer"
                    style={{ backgroundColor: primaryColor }}
                >
                    <Zap className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-lg text-white">¡Jugar ahora!</span>
                </button>

                <p className="text-[8px] font-black uppercase tracking-[0.4em] opacity-20 text-center" style={{ color: textColor }}>
                    Sistema Seguro Pemex
                </p>
            </div>
        </div>
    )
}

export default WelcomeScreen