import React, { useEffect, useRef, useState, useCallback, memo } from 'react'
import { Timer, Activity, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { useGameTurn } from './useGameTurn'

interface ChronoGameProps {
    gameId: string;
    userId: string;
    sessionId: string;
    onFinish: (result?: any) => void;
    primaryColor: string;
    secondaryColor: string;
    difficulty?: 'facil' | 'media' | 'dificil';
    isDemo?: boolean;
}

export const ChronoGame = memo(function ChronoGame({
    gameId,
    userId,
    sessionId,
    onFinish,
    difficulty = 'media',
    isDemo = false
}: ChronoGameProps) {
    const [phase, setPhase] = useState<'ready' | 'running' | 'stopped'>('ready')
    const [displayTime, setDisplayTime] = useState(0)
    const [resultState, setResultState] = useState<'idle' | 'success' | 'fail'>('idle')

    const { playTurn, submitting, serverError } = useGameTurn(gameId, userId)

    const isHard = difficulty === 'dificil'
    const isMedium = difficulty === 'media'

    const [targetTime] = useState(() => {
        const min = 4
        const max = 8
        if (isHard) return parseFloat((Math.random() * (max - min) + min).toFixed(3))
        return Math.floor(Math.random() * (max - min + 1) + min)
    })

    const tolerance = isHard ? 0.010 : isMedium ? 0.05 : 0.40

    const startRef = useRef(0)
    const reqRef = useRef<number | null>(null)

    const updateTimer = useCallback(() => {
        setDisplayTime((Date.now() - startRef.current) / 1000)
        reqRef.current = requestAnimationFrame(updateTimer)
    }, [])

    const handleStart = () => {
        if (submitting || (!sessionId && !isDemo)) return
        setPhase('running')
        setDisplayTime(0)
        setResultState('idle')
        startRef.current = Date.now()
        reqRef.current = requestAnimationFrame(updateTimer)
    }

    const handleStop = async () => {
        if (reqRef.current) {
            cancelAnimationFrame(reqRef.current)
            reqRef.current = null
        }

        const finalTime = (Date.now() - startRef.current) / 1000
        const diff = Math.abs(finalTime - targetTime)
        const isWin = diff <= tolerance

        setDisplayTime(finalTime)
        setPhase('stopped')
        setResultState(isWin ? 'success' : 'fail')

        if (!isWin) {
            try {
                const result = await playTurn(difficulty, sessionId, isDemo, 'lost')
                setTimeout(() => onFinish(result), 2000)
            } catch (err) {
                console.error(err)
                setTimeout(() => onFinish({ success: false, won: false, result: 'lost' }), 2000)
            }
            return
        }

        try {
            const result = await playTurn(difficulty, sessionId, isDemo, 'won')
            setTimeout(() => onFinish(result), 2500)
        } catch (err) {
            console.error(err)
            onFinish({
                success: false,
                error: true,
                won: true,
                reward: 0,
                points: 0
            })
        }
    }

    useEffect(() => {
        return () => {
            if (reqRef.current) cancelAnimationFrame(reqRef.current)
        }
    }, [])

    const progress = Math.min(displayTime / targetTime, 1)
    const dashArray = 565.48
    const dashOffset = dashArray - (progress * dashArray)

    const strokeColor = phase === 'stopped'
        ? (resultState === 'success' ? '#16A34A' : '#DC2626')
        : '#F97316'

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-sm mx-auto">
            <div className="mb-8 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <Zap className="w-3 h-3" style={{ color: '#F97316' }} />
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#6B7280]">
                        Prueba de Sincronía
                    </span>
                </div>
                <h2 className="text-3xl font-black italic text-[#1A1A1A] uppercase tracking-tighter">
                    Crono <span style={{ color: '#F97316' }}>Master</span>
                </h2>
            </div>

            {serverError && (
                <div className="mb-4 w-full rounded-2xl border-2 border-[#DC2626]/20 bg-red-50 px-4 py-3 text-[10px] font-black text-[#DC2626] text-center uppercase tracking-widest leading-tight">
                    {serverError}
                </div>
            )}

            <div className="relative flex h-64 w-64 items-center justify-center mb-10">
                <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full rotate-[-90deg]">
                    <circle cx="100" cy="100" r="90" fill="none" stroke="#F3F4F6" strokeWidth="14" />
                    <circle
                        cx="100" cy="100" r="90" fill="none"
                        stroke={strokeColor}
                        strokeWidth="14"
                        strokeDasharray={dashArray}
                        strokeDashoffset={dashOffset}
                        strokeLinecap="round"
                        className={phase === 'running' ? '' : 'transition-all duration-500 ease-out'}
                        style={{ filter: phase === 'running' ? 'drop-shadow(0 0 8px rgba(249,115,22,0.3))' : 'none' }}
                    />
                </svg>

                <div className="relative z-10 flex flex-col items-center justify-center">
                    <div className="font-mono text-6xl font-black italic tracking-tighter text-[#1A1A1A]">
                        {displayTime.toFixed(isHard ? 3 : 2)}
                        <span className="ml-1 text-xl not-italic text-[#6B7280]">s</span>
                    </div>

                    <div className="mt-5 flex flex-col items-center rounded-2xl px-5 py-2 bg-[#F3F4F6] border border-[#E5E7EB] shadow-inner">
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#6B7280]">Target</span>
                        <span className="text-base font-black text-[#1A1A1A] italic">
                            {isHard ? targetTime.toFixed(3) : targetTime.toFixed(2)}s
                        </span>
                    </div>
                </div>
            </div>

            <div className="w-full space-y-4">
                {phase === 'ready' && (
                    <button
                        onClick={handleStart}
                        disabled={submitting}
                        className="h-20 w-full rounded-full text-lg font-black uppercase italic tracking-widest text-white shadow-xl shadow-orange-500/20 transition-all active:scale-95 border-none cursor-pointer disabled:opacity-50 bg-gradient-to-r from-[#F97316] to-[#C2410C]"
                    >
                        {submitting ? 'VALIDANDO...' : 'INICIAR CICLO'}
                    </button>
                )}

                {phase === 'running' && (
                    <button
                        onClick={handleStop}
                        className="h-20 w-full rounded-full text-lg font-black uppercase italic tracking-widest text-white shadow-xl shadow-black/20 transition-all active:scale-[0.98] border-none cursor-pointer bg-[#1A1A1A]"
                    >
                        <div className="flex items-center justify-center gap-3">
                            <Timer className="w-6 h-6 animate-pulse text-[#F97316]" />
                            <span>¡DETENER YA!</span>
                        </div>
                    </button>
                )}

                {phase === 'stopped' && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center p-6 rounded-[2.5rem] border border-[#E5E7EB] bg-white shadow-xl"
                    >
                        <p className="text-2xl font-black uppercase italic tracking-tighter" style={{ color: resultState === 'success' ? '#16A34A' : '#DC2626' }}>
                            {resultState === 'success' ? 'SINCRONÍA TOTAL' : 'FUERA DE RANGO'}
                        </p>
                        <div className="flex items-center justify-center gap-2 mt-2">
                            <Activity size={12} className="text-[#6B7280]" />
                            <p className="text-[10px] font-black uppercase tracking-widest text-[#6B7280]">
                                {submitting ? 'PROCESANDO TURNO...' : `PRECISIÓN REQUERIDA: ±${tolerance.toFixed(3)}s`}
                            </p>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    )
})