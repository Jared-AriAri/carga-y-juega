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
type Phase = 'intro' | 'select' | 'zoom' | 'kicking' | 'result'
type GoalieReaction = {
    zone: Zone | null
    delayMs: number
}

const SHOT_POS: Record<Zone, { x: number; y: number }> = {
    TL: { x: 18, y: 25 },
    TC: { x: 50, y: 20 },
    TR: { x: 82, y: 25 },
    ML: { x: 18, y: 70 },
    MC: { x: 50, y: 70 },
    MR: { x: 82, y: 70 },
}

const BALL_SAVE_POS: Record<Zone, { x: number; y: number }> = {
    TL: { x: 32, y: 40 },
    TC: { x: 50, y: 35 },
    TR: { x: 68, y: 40 },
    ML: { x: 28, y: 68 },
    MC: { x: 50, y: 65 },
    MR: { x: 72, y: 68 },
}

const GOALIE_SAVE_POS: Record<Zone, { x: number; y: number }> = {
    TL: { x: 40, y: 65 },
    TC: { x: 50, y: 60 },
    TR: { x: 60, y: 65 },
    ML: { x: 35, y: 75 },
    MC: { x: 50, y: 75 },
    MR: { x: 65, y: 75 },
}

const ALL_ZONES: Zone[] = ['TL', 'TC', 'TR', 'ML', 'MC', 'MR']

const getWrongDiveZone = (actualZone: Zone): Zone => {
    const otherZones = ALL_ZONES.filter((zone) => zone !== actualZone)
    return otherZones[Math.floor(Math.random() * otherZones.length)]
}

const getGoalieReaction = (shotZone: Zone, scored: boolean, difficulty: string): GoalieReaction => {
    if (!scored) {
        if (difficulty === 'dificil' || difficulty === 'hard') return { zone: shotZone, delayMs: 30 }
        if (difficulty === 'media' || difficulty === 'medium') return { zone: shotZone, delayMs: 80 }
        return { zone: shotZone, delayMs: 120 }
    }
    if (difficulty === 'dificil' || difficulty === 'hard') return { zone: getWrongDiveZone(shotZone), delayMs: 150 }
    if (difficulty === 'media' || difficulty === 'medium') {
        if (Math.random() < 0.3) return { zone: null, delayMs: 9999 }
        return { zone: getWrongDiveZone(shotZone), delayMs: 250 }
    }
    if (Math.random() < 0.6) return { zone: null, delayMs: 9999 }
    return { zone: getWrongDiveZone(shotZone), delayMs: 400 }
}

const FootballSVG = memo(({ size = 100, className = '' }: { size?: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 120 120" className={`${className} drop-shadow-[0_18px_30px_rgba(0,0,0,0.5)]`}>
        <defs>
            <radialGradient id="ballBasePenalty" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#f8fafc" />
                <stop offset="85%" stopColor="#d1d5db" />
                <stop offset="100%" stopColor="#9ca3af" />
            </radialGradient>
            <radialGradient id="ballShadowPenalty" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
            </radialGradient>
            <linearGradient id="shinePenalty" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#ballBasePenalty)" />
        <circle cx="60" cy="60" r="52" fill="url(#ballShadowPenalty)" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="#111827" strokeWidth="2.2" />
        <g fill="#111827" stroke="#111827" strokeWidth="1.2" strokeLinejoin="round">
            <path d="M60 40 L73 48 L68 63 L52 63 L47 48 Z" />
            <path d="M60 40 L60 23 L77 28 L85 42 L73 48 Z" />
            <path d="M60 40 L47 48 L35 42 L43 28 L60 23 Z" />
            <path d="M73 48 L85 42 L97 54 L92 70 L77 74 L68 63 Z" />
            <path d="M47 48 L35 42 L23 54 L28 70 L43 74 L52 63 Z" />
            <path d="M52 63 L43 74 L50 94 L70 94 L77 74 L68 63 Z" />
        </g>
        <ellipse cx="44" cy="35" rx="18" ry="10" fill="url(#shinePenalty)" transform="rotate(-18 44 35)" opacity="0.55" />
    </svg>
))

const StadiumBackground = memo(({ isZooming, primaryColor, children, isHard }: { isZooming?: boolean; primaryColor: string; children: React.ReactNode; isHard: boolean }) => (
    <div className="flex-1 w-full overflow-hidden bg-white rounded-3xl mt-4 max-h-[80vh] border border-gray-100 shadow-inner relative">
        <div className={`absolute inset-0 transition-all duration-1000 ease-in-out ${isZooming ? 'scale-150 translate-y-[-5%]' : 'scale-100'}`}>
            <div className="absolute inset-0 bg-gray-50" />
            <div className={`absolute top-0 left-0 right-0 h-full transition-opacity duration-1000 ${isHard ? 'opacity-10' : 'opacity-20'}`} style={{ background: `radial-gradient(circle at 50% 0%, ${primaryColor}44 0%, transparent 70%)` }} />
            <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-emerald-50 to-transparent opacity-60" />
        </div>
        <div className="relative z-10 h-full w-full text-black">{children}</div>
    </div>
))

const GoalieSVG = memo(({ isDiving, activeZone, primaryColor, isHard }: { isDiving?: boolean; activeZone?: Zone | null; primaryColor: string; isHard: boolean }) => {
    let rotation = 0
    let translateY = '0px'
    let scale = 1
    let armY = 18
    if (isDiving && activeZone) {
        const isHigh = activeZone.startsWith('T')
        if (isHigh) armY = -2
        switch (activeZone) {
            case 'TL': rotation = -45; translateY = '-10px'; scale = 1.05; break
            case 'TC': rotation = 0; translateY = '-20px'; scale = 1.1; break
            case 'TR': rotation = 45; translateY = '-10px'; scale = 1.05; break
            case 'ML': rotation = -75; translateY = '5px'; break
            case 'MC': rotation = 0; translateY = '10px'; scale = 0.95; armY = 25; break
            case 'MR': rotation = 75; translateY = '5px'; break
        }
    }
    return (
        <svg width="64" height="84" viewBox="0 0 36 52" className={`transition-all duration-300 ease-out drop-shadow-lg ${isHard && !isDiving ? 'animate-[goalieIdle_1.5s_ease-in-out_infinite]' : ''}`} style={{ transform: `rotate(${rotation}deg) translateY(${translateY}) scale(${scale})`, transformOrigin: '50% 100%' }}>
            <rect x="10" y="16" width="16" height="22" rx="4" fill={primaryColor} />
            <circle cx="18" cy="10" r="8" fill="#333" />
            <rect x="2" y={armY} width="8" height="18" rx="2" fill="#555" />
            <rect x="26" y={armY} width="8" height="18" rx="2" fill="#555" />
            <rect x="10" y="38" width="6" height="12" rx="2" fill="#111" />
            <rect x="20" y="38" width="6" height="12" rx="2" fill="#111" />
        </svg>
    )
})

export const PenaltyGame = memo(function PenaltyGame({ gameId, userId, sessionId, onFinish, primaryColor, secondaryColor, difficulty = 'media', isDemo = false }: PenaltyGameProps) {
    const [phase, setPhase] = useState<Phase>('intro')
    const [selectedZone, setSelectedZone] = useState<Zone | null>(null)
    const [scored, setScored] = useState<boolean | null>(null)
    const [goalieDiveZone, setGoalieDiveZone] = useState<Zone | null>(null)
    const [showResultText, setShowResultText] = useState(false)
    const [goalieIdlePos, setGoalieIdlePos] = useState(50)
    const [goalieReadyOffset, setGoalieReadyOffset] = useState(0)
    const goalieIntervalRef = useRef<number | null>(null)
    const reactionTimeoutRef = useRef<number | null>(null)
    const { playTurn, submitting } = useGameTurn(gameId, userId)
    const isHard = difficulty === 'dificil'

    useEffect(() => {
        if (phase !== 'select') {
            if (goalieIntervalRef.current) { clearInterval(goalieIntervalRef.current); goalieIntervalRef.current = null; }
            return
        }
        const intervalMs = isHard ? 480 : 850
        goalieIntervalRef.current = window.setInterval(() => {
            setGoalieIdlePos(prev => {
                const drift = (Math.random() - 0.5) * (isHard ? 3 : 2.4)
                return Math.max(45, Math.min(55, prev + drift))
            })
            setGoalieReadyOffset(prev => (prev === 0 ? (Math.random() > 0.5 ? -1 : 1) : 0))
        }, intervalMs)
        return () => { if (goalieIntervalRef.current) clearInterval(goalieIntervalRef.current) }
    }, [phase, isHard])

    const handleShoot = useCallback(async () => {
        if (!selectedZone || submitting || (!sessionId && !isDemo)) return
        if (goalieIntervalRef.current) { clearInterval(goalieIntervalRef.current); goalieIntervalRef.current = null; }
        setGoalieReadyOffset(0); setGoalieIdlePos(50); setGoalieDiveZone(null); setPhase('zoom')
        try {
            const result = await playTurn(difficulty, sessionId, isDemo)
            const isGoal = !!(result?.success && result.won)
            setScored(isGoal)
            const reaction = getGoalieReaction(selectedZone, isGoal, difficulty)
            setTimeout(() => {
                setPhase('kicking')
                if (reaction.zone) {
                    reactionTimeoutRef.current = window.setTimeout(() => setGoalieDiveZone(reaction.zone), reaction.delayMs)
                }
                setTimeout(() => {
                    setShowResultText(true); setPhase('result')
                    setTimeout(() => onFinish(result), 2200)
                }, 1100)
            }, 600)
        } catch {
            setPhase('select'); setGoalieDiveZone(null); setGoalieIdlePos(50);
            onFinish({ success: false, won: false })
        }
    }, [selectedZone, submitting, difficulty, playTurn, onFinish, sessionId, isDemo])

    if (phase === 'intro') {
        return (
            <StadiumBackground primaryColor={primaryColor} isHard={isHard}>
                <div className="flex h-full flex-col items-center justify-center px-6 py-10 animate-in fade-in zoom-in duration-1000">
                    <FootballSVG size={120} className="animate-bounce mb-8" />
                    <h1 className="mb-4 text-center text-4xl font-black uppercase italic text-gray-900 tracking-tighter">
                        ULTIMATE <span style={{ color: primaryColor }}>PENALTY</span>
                    </h1>
                    <p className="mb-8 text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">
                        {isHard ? 'MODO LEYENDA' : 'DEMUESTRA TU PUNTERÍA'}
                    </p>
                    <button onClick={() => setPhase('select')} className="h-16 w-full max-w-xs rounded-2xl text-lg font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 border-none cursor-pointer text-white" style={{ backgroundColor: primaryColor }}>
                        ¡JUGAR!
                    </button>
                </div>
            </StadiumBackground>
        )
    }

    const isKicking = phase === 'kicking' || phase === 'result'
    const ballTarget = selectedZone ? (scored === false ? BALL_SAVE_POS[selectedZone] : SHOT_POS[selectedZone]) : null
    const goalieDisplayX = goalieDiveZone ? GOALIE_SAVE_POS[goalieDiveZone].x : goalieIdlePos
    const goalieDisplayY = goalieDiveZone ? GOALIE_SAVE_POS[goalieDiveZone].y : 75

    return (
        <StadiumBackground isZooming={phase !== 'select'} primaryColor={primaryColor} isHard={isHard}>
            <div className="flex h-full flex-col items-center px-4 py-8">
                <style>{`@keyframes goalieIdle { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-2px); } }`}</style>
                <div className="mb-6 flex flex-col items-center gap-1 text-center">
                    <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${isHard ? 'text-red-600 animate-pulse' : 'text-gray-400'}`}>
                        {isHard ? 'DIFICULTAD MÁXIMA' : "MATCH DAY '26"}
                    </span>
                    <h2 className="text-2xl font-black italic text-gray-900 uppercase tracking-tight">
                        {phase === 'select' ? 'ELIGE TU TIRO' : 'DEFINIENDO...'}
                    </h2>
                </div>
                <div className={`relative w-full max-w-sm aspect-[4/3] mb-8 transition-all duration-700 ${isHard ? 'scale-[0.9]' : 'scale-100'}`}>
                    <div className="absolute inset-0 rounded-t-xl border-x-4 border-t-4 border-gray-200 bg-gray-50/50 overflow-hidden">
                        <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 z-10">
                            {ALL_ZONES.map((zone) => (
                                <button key={zone} onClick={() => phase === 'select' && setSelectedZone(zone)} className={`relative transition-all duration-200 border border-gray-200/20 cursor-pointer p-0 m-0 ${selectedZone === zone ? 'bg-gray-200/30' : 'hover:bg-gray-100/40'}`} disabled={phase !== 'select'}>
                                    {selectedZone === zone && !isKicking && (
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                            <div className="h-8 w-8 border-2 rounded-full animate-ping" style={{ borderColor: primaryColor }} />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                        {isKicking && ballTarget && (
                            <div className="absolute z-20 transition-all ease-out" style={{ left: `${ballTarget.x}%`, top: `${ballTarget.y}%`, transform: `translate(-50%, -50%) scale(${scored === false ? 0.5 : 0.3})`, transitionDuration: scored === false ? '250ms' : '500ms' }}>
                                <FootballSVG size={42} className={scored === false && phase === 'result' ? '' : 'animate-spin'} />
                            </div>
                        )}
                        <div className="absolute bottom-[2%] z-30 transition-all duration-300 ease-out" style={{ left: `${goalieDisplayX}%`, top: `${goalieDisplayY}%`, transform: `translate(-50%, -100%) translateX(${goalieDiveZone ? 0 : goalieReadyOffset}px)` }}>
                            <GoalieSVG primaryColor={primaryColor} isDiving={!!goalieDiveZone} activeZone={goalieDiveZone} isHard={isHard} />
                        </div>
                        {showResultText && (
                            <div className="absolute inset-0 z-40 flex items-center justify-center bg-white/90 backdrop-blur-sm animate-in fade-in duration-500">
                                <span className="text-5xl font-black italic uppercase tracking-tighter" style={{ color: scored ? '#10B981' : '#EF4444' }}>
                                    {scored ? '¡GOL!' : 'ATAJADO'}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
                {phase === 'select' && (
                    <div className="w-full max-w-xs space-y-5 animate-in slide-in-from-bottom duration-700">
                        <button onClick={handleShoot} disabled={!selectedZone || submitting} className="h-16 w-full rounded-2xl text-lg font-black uppercase tracking-widest shadow-lg transition-all active:scale-95 border-none cursor-pointer text-white" style={{ backgroundColor: primaryColor }}>
                            {submitting ? 'ESPERA...' : 'FUSILAR'}
                        </button>
                    </div>
                )}
            </div>
        </StadiumBackground>
    )
})