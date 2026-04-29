import React, { useEffect, useRef, useState, useCallback, memo } from 'react'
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
type GoalieReaction = { zone: Zone | null; delayMs: number }

const ALL_ZONES: Zone[] = ['TL', 'TC', 'TR', 'ML', 'MC', 'MR']

const ZONE_LABEL: Record<Zone, string> = {
    TL: 'Arriba Izq', TC: 'Arriba Centro', TR: 'Arriba Der',
    ML: 'Abajo Izq', MC: 'Abajo Centro', MR: 'Abajo Der',
}

const ZONE_BALL_POS: Record<Zone, { x: number; y: number }> = {
    TL: { x: 15, y: 20 },
    TC: { x: 50, y: 15 },
    TR: { x: 85, y: 20 },
    ML: { x: 15, y: 65 },
    MC: { x: 50, y: 65 },
    MR: { x: 85, y: 65 },
}

const ZONE_GOALIE_POS: Record<Zone, { x: number; y: number; rotate: number; scaleX: number }> = {
    TL: { x: 20, y: 28, rotate: -50, scaleX: 1 },
    TC: { x: 50, y: 18, rotate: 0, scaleX: 1 },
    TR: { x: 80, y: 28, rotate: 50, scaleX: -1 },
    ML: { x: 20, y: 68, rotate: -20, scaleX: 1 },
    MC: { x: 50, y: 72, rotate: 0, scaleX: 1 },
    MR: { x: 80, y: 68, rotate: 20, scaleX: -1 },
}

const getWrongDiveZone = (zone: Zone): Zone => {
    const others = ALL_ZONES.filter(z => z !== zone)
    return others[Math.floor(Math.random() * others.length)]
}

const getGoalieReaction = (shotZone: Zone, scored: boolean, difficulty: string): GoalieReaction => {
    if (!scored) {
        const delay = difficulty === 'dificil' ? 30 : difficulty === 'media' ? 80 : 120
        return { zone: shotZone, delayMs: delay }
    }
    if (difficulty === 'dificil') return { zone: getWrongDiveZone(shotZone), delayMs: 150 }
    if (difficulty === 'media') {
        if (Math.random() < 0.3) return { zone: null, delayMs: 9999 }
        return { zone: getWrongDiveZone(shotZone), delayMs: 250 }
    }
    if (Math.random() < 0.6) return { zone: null, delayMs: 9999 }
    return { zone: getWrongDiveZone(shotZone), delayMs: 400 }
}

const FootballSVG = memo(({ size = 100, className = '' }: { size?: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 120 120" className={`${className} drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]`}>
        <defs>
            <radialGradient id="pg_ballBase" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#f0f0f0" />
                <stop offset="100%" stopColor="#9ca3af" />
            </radialGradient>
            <linearGradient id="pg_shine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#pg_ballBase)" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="#111827" strokeWidth="2.2" />
        <g fill="#111827" stroke="#111827" strokeWidth="1.2" strokeLinejoin="round">
            <path d="M60 40 L73 48 L68 63 L52 63 L47 48 Z" />
            <path d="M60 40 L60 23 L77 28 L85 42 L73 48 Z" />
            <path d="M60 40 L47 48 L35 42 L43 28 L60 23 Z" />
            <path d="M73 48 L85 42 L97 54 L92 70 L77 74 L68 63 Z" />
            <path d="M47 48 L35 42 L23 54 L28 70 L43 74 L52 63 Z" />
            <path d="M52 63 L43 74 L50 94 L70 94 L77 74 L68 63 Z" />
        </g>
        <ellipse cx="44" cy="35" rx="16" ry="9" fill="url(#pg_shine)" transform="rotate(-18 44 35)" opacity="0.6" />
    </svg>
))

const GoalieSVG = memo(({ primaryColor, isIdle, idleOffset }: { primaryColor: string; isIdle: boolean; idleOffset: number }) => (
    <svg
        width="44" height="60" viewBox="0 0 36 52"
        className="drop-shadow-lg"
        style={{ transform: `translateY(${isIdle ? idleOffset : 0}px)`, transition: isIdle ? 'transform 0.4s ease-in-out' : 'none' }}
    >
        <rect x="10" y="16" width="16" height="22" rx="4" fill={primaryColor} />
        <circle cx="18" cy="10" r="8" fill="#1a1a2e" />
        <rect x="1" y="18" width="9" height="16" rx="2" fill="#4a4a6a" />
        <rect x="26" y="18" width="9" height="16" rx="2" fill="#4a4a6a" />
        <rect x="10" y="38" width="6" height="12" rx="2" fill="#111" />
        <rect x="20" y="38" width="6" height="12" rx="2" fill="#111" />
    </svg>
))

export const PenaltyGame = memo(function PenaltyGame({
    gameId, userId, sessionId, onFinish, primaryColor, secondaryColor, difficulty = 'media', isDemo = false
}: PenaltyGameProps) {
    const [phase, setPhase] = useState<Phase>('intro')
    const [selectedZone, setSelectedZone] = useState<Zone | null>(null)
    const [scored, setScored] = useState<boolean | null>(null)
    const [goalieDiveZone, setGoalieDiveZone] = useState<Zone | null>(null)
    const [ballInFlight, setBallInFlight] = useState(false)
    const [showResult, setShowResult] = useState(false)
    const [idleOffset, setIdleOffset] = useState(0)
    const idleRef = useRef<number | null>(null)
    const { playTurn, submitting } = useGameTurn(gameId, userId)
    const isHard = difficulty === 'dificil'

    useEffect(() => {
        if (phase !== 'select') {
            if (idleRef.current) clearInterval(idleRef.current)
            return
        }
        idleRef.current = window.setInterval(() => {
            setIdleOffset(prev => prev === 0 ? (Math.random() > 0.5 ? -2 : 2) : 0)
        }, isHard ? 400 : 700)
        return () => { if (idleRef.current) clearInterval(idleRef.current) }
    }, [phase, isHard])

    const handleShoot = useCallback(async () => {
        if (!selectedZone || submitting || (!sessionId && !isDemo)) return
        if (idleRef.current) clearInterval(idleRef.current)
        setPhase('kicking')
        setBallInFlight(true)

        try {
            const result = await playTurn(difficulty, sessionId, isDemo)
            const isGoal = !!(result?.success && result.won)
            setScored(isGoal)
            const reaction = getGoalieReaction(selectedZone, isGoal, difficulty)

            if (reaction.zone) {
                setTimeout(() => setGoalieDiveZone(reaction.zone), reaction.delayMs)
            }

            setTimeout(() => {
                setShowResult(true)
                setPhase('result')
                setTimeout(() => onFinish(result), 2000)
            }, 1400)
        } catch {
            onFinish({ success: false, won: false })
        }
    }, [selectedZone, submitting, difficulty, playTurn, onFinish, sessionId, isDemo])

    const goaliePos = goalieDiveZone
        ? ZONE_GOALIE_POS[goalieDiveZone]
        : { x: 50, y: 72, rotate: 0, scaleX: 1 }

    const ballPos = selectedZone && ballInFlight
        ? (scored === false ? { x: 38, y: 55 } : ZONE_BALL_POS[selectedZone])
        : { x: 50, y: 88 }

    if (phase === 'intro') {
        return (
            <div className="flex-1 flex flex-col min-h-0 w-full" style={{ background: 'linear-gradient(180deg, #0f2d1a 0%, #1a472a 40%, #2d6a3f 100%)' }}>
                <div className="flex h-full flex-col items-center justify-center px-6 gap-8">
                    <div className="relative flex items-center justify-center">
                        <div className="absolute w-32 h-32 rounded-full blur-3xl opacity-40" style={{ backgroundColor: primaryColor }} />
                        <FootballSVG size={100} className="animate-bounce relative z-10" />
                    </div>
                    <div className="text-center">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mb-3">
                            {isHard ? 'MODO LEYENDA' : 'DEMUESTRA TU PUNTERÍA'}
                        </p>
                        <h1 className="text-5xl font-black uppercase italic text-white tracking-tighter drop-shadow-2xl">
                            ULTIMATE<br /><span style={{ color: secondaryColor }}>PENALTY</span>
                        </h1>
                    </div>
                    <button
                        onClick={() => setPhase('select')}
                        className="h-14 w-full max-w-xs rounded-2xl text-base font-black uppercase tracking-widest border-none cursor-pointer text-white transition-all active:scale-95"
                        style={{ backgroundColor: primaryColor, boxShadow: `0 12px 40px ${primaryColor}88` }}
                    >
                        ¡JUGAR!
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="flex-1 flex flex-col min-h-0 w-full">
            <style>{`
                @keyframes pg_ballFly {
                    0% { transform: translate(-50%, -50%) scale(1); }
                    40% { transform: translate(-50%, -50%) scale(0.55) rotate(360deg); }
                    100% { transform: translate(-50%, -50%) scale(0.38) rotate(720deg); }
                }
                @keyframes pg_goalieIdle {
                    0%, 100% { transform: translate(-50%, -100%) scaleX(1); }
                    50% { transform: translate(-50%, calc(-100% - 3px)) scaleX(1); }
                }
            `}</style>

            <div className="shrink-0 px-4 pt-4 pb-2 pr-14 flex items-center justify-between">
                <div>
                    <p className={`text-[9px] font-black uppercase tracking-[0.4em] ${isHard ? 'text-red-500 animate-pulse' : 'text-gray-400'}`}>
                        {isHard ? '⚡ MODO LEYENDA' : "MATCH DAY '26"}
                    </p>
                    <h2 className="text-lg font-black italic text-gray-900 uppercase tracking-tight leading-none">
                        {phase === 'select' ? 'ELIGE TU TIRO' : showResult ? (scored ? '¡GOLAZO!' : 'ATAJADO') : 'DEFINIENDO...'}
                    </h2>
                </div>
                {selectedZone && phase === 'select' && (
                    <div className="px-3 py-1.5 rounded-full border-2 border-gray-100 bg-gray-50">
                        <p className="text-[9px] font-black uppercase tracking-wider text-gray-500">{ZONE_LABEL[selectedZone]}</p>
                    </div>
                )}
            </div>

            <div className="flex-1 min-h-0 mx-4 mb-4 rounded-3xl overflow-hidden relative" style={{ background: 'linear-gradient(180deg, #1a472a 0%, #2d6a3f 35%, #3a7d4e 70%, #4a8f5c 100%)' }}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(255,255,255,0.4) 28px, rgba(255,255,255,0.4) 29px)' }} />
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 28px, rgba(255,255,255,0.4) 28px, rgba(255,255,255,0.4) 29px)' }} />

                <div className="absolute bottom-0 left-0 right-0 h-[30%]" style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.35) 0%, transparent 100%)' }} />

                <div className="absolute bottom-[22%] left-1/2 w-[24px] h-[24px] rounded-full border-2 border-white/30 -translate-x-1/2" />
                <div className="absolute bottom-[22%] left-0 right-0 border-t border-white/20" />
                <div className="absolute bottom-[22%] left-1/4 right-1/4 top-0 border-x border-white/10" />

                <div className="absolute top-[4%] left-[8%] right-[8%]" style={{ height: '48%' }}>
                    <div className="relative w-full h-full">
                        <div className="absolute inset-0 border-[4px] border-white rounded-t-sm shadow-[0_0_30px_rgba(255,255,255,0.4),inset_0_0_20px_rgba(255,255,255,0.05)]" style={{ borderBottom: 'none' }} />
                        <div className="absolute -left-[2px] bottom-[-2px] w-[4px] h-[18%] bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                        <div className="absolute -right-[2px] bottom-[-2px] w-[4px] h-[18%] bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                        <div className="absolute bottom-[-4px] left-[-4px] right-[-4px] h-[4px] bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />

                        <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 z-10">
                            {ALL_ZONES.map(zone => (
                                <button
                                    key={zone}
                                    onClick={() => phase === 'select' && setSelectedZone(prev => prev === zone ? null : zone)}
                                    disabled={phase !== 'select'}
                                    className="relative border border-white/10 cursor-pointer p-0 m-0 transition-all duration-150 bg-transparent"
                                    style={{ backgroundColor: selectedZone === zone ? 'rgba(255,255,255,0.18)' : 'transparent' }}
                                >
                                    {selectedZone === zone && phase === 'select' && (
                                        <>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-10 h-10 rounded-full border-2 animate-ping opacity-60" style={{ borderColor: secondaryColor }} />
                                            </div>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-5 h-5 rounded-full border-2" style={{ borderColor: secondaryColor }} />
                                            </div>
                                        </>
                                    )}
                                </button>
                            ))}
                        </div>

                        <div
                            className="absolute z-30 transition-all ease-out"
                            style={{
                                left: `${goaliePos.x}%`,
                                top: `${goaliePos.y}%`,
                                transform: `translate(-50%, -100%) rotate(${goaliePos.rotate}deg) scaleX(${goaliePos.scaleX})`,
                                transformOrigin: '50% 100%',
                                transitionDuration: goalieDiveZone ? '280ms' : '300ms',
                            }}
                        >
                            <GoalieSVG primaryColor={primaryColor} isIdle={phase === 'select'} idleOffset={idleOffset} />
                        </div>

                        {ballInFlight && selectedZone && (
                            <div
                                className="absolute z-20"
                                style={{
                                    left: `${ballPos.x}%`,
                                    top: `${ballPos.y}%`,
                                    transform: 'translate(-50%, -50%)',
                                    transition: 'left 0.55s cubic-bezier(0.2,0,0.4,1), top 0.55s cubic-bezier(0.3,0,0.3,1)',
                                }}
                            >
                                <FootballSVG size={34} className={!showResult ? 'animate-spin' : ''} />
                            </div>
                        )}

                        {showResult && (
                            <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/55 backdrop-blur-[2px] rounded-t-sm">
                                <p className="text-5xl font-black italic uppercase tracking-tighter drop-shadow-2xl" style={{ color: scored ? '#10B981' : '#EF4444' }}>
                                    {scored ? '¡GOL!' : 'ATAJADO'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <div
                    className="absolute z-20 transition-all"
                    style={{
                        left: `${ballInFlight ? ballPos.x : 50}%`,
                        bottom: ballInFlight ? 'auto' : '18%',
                        top: ballInFlight ? `${ballPos.y + 48}%` : 'auto',
                        transform: 'translate(-50%, 0)',
                        transition: ballInFlight ? 'left 0.55s cubic-bezier(0.2,0,0.4,1), top 0.55s cubic-bezier(0.3,0,0.3,1)' : 'none',
                        display: ballInFlight ? 'none' : 'block',
                    }}
                >
                    {!ballInFlight && <FootballSVG size={28} />}
                </div>
            </div>

            {phase === 'select' && (
                <div className="shrink-0 px-4 pb-4">
                    <button
                        onClick={handleShoot}
                        disabled={!selectedZone || submitting}
                        className="h-14 w-full rounded-2xl text-base font-black uppercase tracking-widest border-none cursor-pointer text-white transition-all active:scale-[0.98] disabled:opacity-40"
                        style={{
                            backgroundColor: primaryColor,
                            boxShadow: selectedZone ? `0 8px 28px ${primaryColor}66` : 'none',
                        }}
                    >
                        {submitting ? 'ESPERA...' : selectedZone ? '⚽ ¡FUSILAR!' : 'ELIGE UN ÁNGULO'}
                    </button>
                </div>
            )}
        </div>
    )
})