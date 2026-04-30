import React, { useState, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameTurn } from './useGameTurn'

interface PenaltyGameProps {
    gameId: string;
    userId: string;
    sessionId: string;
    onFinish: (result: any) => void;
    primaryColor: string;
    secondaryColor: string;
    difficulty?: 'facil' | 'media' | 'dificil';
    isDemo?: boolean;
}

type Zone = 'TL' | 'TC' | 'TR' | 'ML' | 'MC' | 'MR'
type Phase = 'intro' | 'select' | 'kicking' | 'result'
type DiveType = 'idle' | 'high' | 'low'

const ALL_ZONES: Zone[] = ['TL', 'TC', 'TR', 'ML', 'MC', 'MR']

const ZONE_BALL_GOAL: Record<Zone, { x: string; y: string }> = {
    TL: { x: '20%', y: '18%' },
    TC: { x: '50%', y: '14%' },
    TR: { x: '80%', y: '18%' },
    ML: { x: '20%', y: '40%' },
    MC: { x: '50%', y: '40%' },
    MR: { x: '80%', y: '40%' },
}

const ZONE_GOALIE_DIVE: Record<Zone, { x: string; y: string; rotate: number }> = {
    TL: { x: '25%', y: '28%', rotate: -65 },
    TC: { x: '50%', y: '25%', rotate: 0 },
    TR: { x: '75%', y: '28%', rotate: 65 },
    ML: { x: '25%', y: '48%', rotate: -75 },
    MC: { x: '50%', y: '48%', rotate: 0 },
    MR: { x: '75%', y: '48%', rotate: 75 },
}

const getWrongDiveZone = (zone: Zone): Zone => {
    const others = ALL_ZONES.filter(z => z !== zone)
    return others[Math.floor(Math.random() * others.length)]
}

const getGoalieReaction = (shotZone: Zone, scored: boolean): Zone => {
    if (!scored) return shotZone
    if (Math.random() > 0.5 && shotZone !== 'TC' && shotZone !== 'MC') return shotZone.includes('C') ? 'TL' : 'MC'
    return getWrongDiveZone(shotZone)
}

const FootballSVG = memo(({ size = 100, className = '' }: { size?: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 120 120" className={`drop-shadow-2xl ${className}`}>
        <circle cx="60" cy="60" r="52" fill="#FFFFFF" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="#1A1A1A" strokeWidth="3" />
        <g fill="#1A1A1A">
            <path d="M60 38 L75 48 L70 65 L50 65 L45 48 Z" />
            <path d="M60 38 L60 18 L78 24 L88 42 L75 48 Z" />
            <path d="M60 38 L45 48 L32 42 L42 24 L60 18 Z" />
            <path d="M75 48 L88 42 L102 56 L96 74 L78 78 L70 65 Z" />
            <path d="M45 48 L32 42 L18 56 L24 74 L42 78 L50 65 Z" />
            <path d="M50 65 L42 78 L50 100 L70 100 L78 78 L70 65 Z" />
        </g>
    </svg>
))

const GoalieSVG = memo(({ diveType }: { diveType: DiveType }) => {
    const isHigh = diveType === 'high'
    const isLow = diveType === 'low'

    const armY = isHigh ? 0 : 18
    const bodyOffset = isLow ? 10 : 0
    const legHeight = isLow ? 6 : 14

    return (
        <svg width="70" height="90" viewBox="0 0 36 52" className="drop-shadow-2xl overflow-visible">
            <defs>
                <clipPath id="logo-clip"><rect x="12.5" y="19" width="11" height="11" rx="2" /></clipPath>
            </defs>
            <g style={{ transform: `translateY(${bodyOffset}px)`, transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                <rect x="8" y="16" width="20" height="22" rx="4" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
                <image href="/images/logo.jpg" x="12.5" y="19" width="11" height="11" preserveAspectRatio="xMidYMid slice" clipPath="url(#logo-clip)" />
                <circle cx="18" cy="10" r="7" fill="#E5E7EB" />

                <rect x="1" y={armY} width="7" height="18" rx="3" fill="#F97316" style={{ transition: 'y 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }} />
                <rect x="28" y={armY} width="7" height="18" rx="3" fill="#F97316" style={{ transition: 'y 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }} />
            </g>

            <rect x="10" y={38 + bodyOffset} width="6" height={legHeight} rx="2" fill="#1A1A1A" style={{ transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }} />
            <rect x="20" y={38 + bodyOffset} width="6" height={legHeight} rx="2" fill="#1A1A1A" style={{ transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }} />
        </svg>
    )
})

export const PenaltyGame = memo(function PenaltyGame({
    gameId, userId, sessionId, onFinish, difficulty = 'media', isDemo = false
}: PenaltyGameProps) {
    const [phase, setPhase] = useState<Phase>('intro')
    const [selectedZone, setSelectedZone] = useState<Zone | null>(null)
    const [scored, setScored] = useState<boolean | null>(null)
    const [goalieDiveZone, setGoalieDiveZone] = useState<Zone | null>(null)
    const [ballInFlight, setBallInFlight] = useState(false)
    const [showResult, setShowResult] = useState(false)

    const { playTurn, submitting, serverError } = useGameTurn(gameId, userId)
    const isHard = difficulty === 'dificil'

    const handleShoot = useCallback(async () => {
        if (!selectedZone || submitting || (!sessionId && !isDemo)) return
        setPhase('kicking')

        try {
            const result = await playTurn(difficulty, sessionId, isDemo)
            const isGoal = !!(result?.success && result.won)

            const reactionZone = getGoalieReaction(selectedZone, isGoal)

            setScored(isGoal)
            setGoalieDiveZone(reactionZone)
            setBallInFlight(true)

            setTimeout(() => {
                setShowResult(true)
                setTimeout(() => onFinish(result), 2000)
            }, 800)
        } catch {
            onFinish({ success: false, won: false })
        }
    }, [selectedZone, submitting, difficulty, playTurn, onFinish, sessionId, isDemo])

    const diveType: DiveType = (phase === 'kicking' || phase === 'result') && goalieDiveZone
        ? (goalieDiveZone.startsWith('T') ? 'high' : 'low')
        : 'idle'

    if (phase === 'intro') {
        return (
            <div className="flex-1 flex flex-col min-h-0 w-full" style={{ background: 'linear-gradient(180deg, #1A1A1A 0%, #2D2D2D 100%)' }}>
                <div className="flex h-full flex-col items-center justify-center px-6 gap-8">
                    <div className="relative flex items-center justify-center">
                        <div className="absolute w-32 h-32 rounded-full blur-3xl opacity-30" style={{ backgroundColor: '#F97316' }} />
                        <FootballSVG size={100} className="animate-bounce relative z-10" />
                    </div>
                    <div className="text-center">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#F97316] mb-3 italic">
                            {isHard ? 'MODO EXPERTO' : 'RETO DE SERVICIO'}
                        </p>
                        <h1 className="text-5xl font-black uppercase italic text-white tracking-tighter drop-shadow-2xl">
                            PENALTY<br /><span style={{ color: '#F97316' }}>STATION</span>
                        </h1>
                    </div>
                    <button onClick={() => setPhase('select')} className="h-14 w-full max-w-xs rounded-full text-base font-black uppercase tracking-widest border-none cursor-pointer text-white transition-all active:scale-95 bg-gradient-to-r from-[#F97316] to-[#C2410C]" style={{ boxShadow: `0 12px 40px rgba(249,115,22,0.4)` }}>
                        INICIAR
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="flex-1 flex flex-col min-h-0 w-full bg-white">
            <div className="shrink-0 px-6 pt-6 pb-4">
                <p className={`text-[9px] font-black uppercase tracking-[0.4em] ${isHard ? 'text-[#DC2626] animate-pulse' : 'text-[#6B7280]'}`}>
                    {isHard ? '⚡ MODO CRÍTICO' : "ESTACIÓN DE JUEGO"}
                </p>
                <h2 className="text-2xl font-black italic text-[#1A1A1A] uppercase tracking-tight leading-none">
                    {phase === 'select' ? 'ELIGE TU TIRO' : phase === 'kicking' ? 'EJECUTANDO...' : 'FINALIZADO'}
                </h2>
                {serverError && <p className="text-[10px] text-[#DC2626] font-black mt-2">{serverError}</p>}
            </div>

            <div className="flex-1 min-h-0 mx-4 mb-4 rounded-[2.5rem] overflow-hidden relative shadow-inner bg-gradient-to-b from-[#1a472a] to-[#2d6a3f]">
                <div className="absolute top-[10%] left-[10%] right-[10%] h-[35%] opacity-20" style={{ backgroundImage: 'linear-gradient(to right, white 2px, transparent 2px), linear-gradient(to bottom, white 2px, transparent 2px)', backgroundSize: '15px 15px' }} />

                <div className="absolute top-[48%] left-0 right-0 h-1 bg-white/40" />
                <div className="absolute top-[48%] bottom-0 left-[20%] w-1 bg-white/20" />
                <div className="absolute top-[48%] bottom-0 right-[20%] w-1 bg-white/20" />
                <div className="absolute top-[85%] left-1/2 w-4 h-4 -ml-2 -mt-2 bg-white/60 rounded-full" />

                <div className="absolute top-[10%] left-[10%] right-[10%] h-[38%] border-[6px] border-white rounded-t-lg z-10" style={{ borderBottom: 'none' }}>
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-2">
                        {ALL_ZONES.map(zone => (
                            <button
                                key={zone}
                                onClick={() => phase === 'select' && setSelectedZone(prev => prev === zone ? null : zone)}
                                disabled={phase !== 'select'}
                                className="relative bg-transparent border border-white/10 outline-none cursor-pointer hover:bg-white/5 transition-colors"
                                style={{ backgroundColor: selectedZone === zone ? 'rgba(249,115,22,0.3)' : 'transparent' }}
                            >
                                {selectedZone === zone && phase === 'select' && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-full border-4 border-[#F97316] animate-ping opacity-80" />
                                        <div className="w-5 h-5 rounded-full bg-[#F97316] shadow-[0_0_15px_#F97316]" />
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    className="absolute z-20"
                    initial={false}
                    animate={{
                        left: goalieDiveZone ? ZONE_GOALIE_DIVE[goalieDiveZone].x : '50%',
                        top: goalieDiveZone ? ZONE_GOALIE_DIVE[goalieDiveZone].y : '48%',
                        rotate: goalieDiveZone ? ZONE_GOALIE_DIVE[goalieDiveZone].rotate : 0,
                        y: phase === 'select' ? ["-100%", "calc(-100% - 6px)", "-100%"] : "-100%",
                        x: "-50%"
                    }}
                    transition={{
                        left: { duration: 0.35, ease: "easeOut" },
                        top: { duration: 0.35, ease: "easeOut" },
                        rotate: { duration: 0.35 },
                        y: phase === 'select' ? { repeat: Infinity, duration: 1, ease: "easeInOut" } : { duration: 0.1 }
                    }}
                    style={{ originY: 1 }}
                >
                    <GoalieSVG diveType={diveType} />
                </motion.div>

                <motion.div
                    className="absolute z-30"
                    initial={false}
                    animate={{
                        left: ballInFlight ? (scored ? ZONE_BALL_GOAL[selectedZone!].x : ZONE_GOALIE_DIVE[goalieDiveZone!].x) : '50%',
                        top: ballInFlight ? (scored ? ZONE_BALL_GOAL[selectedZone!].y : ZONE_GOALIE_DIVE[goalieDiveZone!].y) : '85%',
                        scale: ballInFlight ? 0.55 : 1,
                        rotate: ballInFlight ? 720 : 0,
                        x: "-50%",
                        y: "-50%"
                    }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                >
                    <FootballSVG size={45} />
                </motion.div>

                <AnimatePresence>
                    {showResult && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-[2px]"
                        >
                            <p className="text-6xl font-black italic uppercase tracking-tighter text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                                {scored ? <span className="text-[#16A34A]">¡GOL!</span> : <span className="text-[#DC2626]">FALLO</span>}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {phase === 'select' && (
                <div className="shrink-0 px-6 pb-6">
                    <button
                        onClick={handleShoot}
                        disabled={!selectedZone || submitting}
                        className="h-16 w-full rounded-full text-lg font-black uppercase tracking-widest border-none cursor-pointer text-white transition-all active:scale-95 disabled:opacity-40 bg-gradient-to-r from-[#1A1A1A] to-[#333333]"
                        style={{ boxShadow: selectedZone ? `0 12px 30px rgba(0,0,0,0.2)` : 'none' }}
                    >
                        {submitting ? 'VALIDANDO...' : selectedZone ? '⚽ EJECUTAR TIRO' : 'SELECCIONA ÁNGULO'}
                    </button>
                </div>
            )}
        </div>
    )
})