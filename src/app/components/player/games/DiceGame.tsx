import React, { useCallback, useState, useEffect, useRef, memo } from 'react'
import { Fuel, Dice5 } from 'lucide-react'
import { useGameTurn } from './useGameTurn'

const DOT_POSITIONS = {
    TL: [25, 25], TR: [75, 25],
    ML: [25, 50], C: [50, 50], MR: [75, 50],
    BL: [25, 75], BR: [75, 75],
} as const

const ACTIVE_DOTS: Record<number, (keyof typeof DOT_POSITIONS)[]> = {
    1: ['C'],
    2: ['TL', 'BR'],
    3: ['TL', 'C', 'BR'],
    4: ['TL', 'TR', 'BL', 'BR'],
    5: ['TL', 'TR', 'C', 'BL', 'BR'],
    6: ['TL', 'TR', 'ML', 'MR', 'BL', 'BR'],
}

const Die = memo(({ value, rolling, primaryColor }: { value: number; rolling: boolean; primaryColor: string }) => (
    <div
        className={`relative h-20 w-20 sm:h-24 sm:w-24 rounded-[2rem] border-4 transition-all duration-150 transform-gpu ${rolling ? 'scale-90 animate-bounce' : 'scale-100'}`}
        style={{
            backgroundColor: '#FFFFFF',
            borderColor: rolling ? 'rgba(0,0,0,0.05)' : `${primaryColor}40`,
            boxShadow: !rolling ? '0 10px 25px rgba(0,0,0,0.08)' : 'none',
        }}
    >
        <svg width="100%" height="100%" viewBox="0 0 100 100">
            {(Object.keys(DOT_POSITIONS) as Array<keyof typeof DOT_POSITIONS>).map((pos) => {
                const isActive = ACTIVE_DOTS[value]?.includes(pos)
                const [cx, cy] = DOT_POSITIONS[pos]
                return (
                    <circle
                        key={pos}
                        cx={cx} cy={cy} r="7"
                        fill={rolling ? '#E2E8F0' : primaryColor}
                        style={{
                            opacity: isActive ? 1 : 0,
                            transform: isActive ? 'scale(1)' : 'scale(0)',
                            transition: 'all 0.2s ease-out',
                            transformOrigin: `${cx}px ${cy}px`,
                        }}
                    />
                )
            })}
        </svg>
    </div>
))

interface DiceGameProps {
    gameId: string;
    userId: string;
    sessionId: string;
    onFinish: (result: any) => void;
    primaryColor: string;
    secondaryColor: string;
    difficulty?: 'facil' | 'media' | 'dificil';
    isDemo?: boolean;
}

export const DiceGame = memo(function DiceGame({
    gameId,
    userId,
    sessionId,
    onFinish,
    primaryColor,
    secondaryColor,
    difficulty = 'media',
    isDemo = false
}: DiceGameProps) {
    const numDice = difficulty === 'dificil' ? 3 : 2
    const maxScore = numDice * 6

    const [rolling, setRolling] = useState(false)
    const [dice, setDice] = useState<number[]>(Array(numDice).fill(1))
    const [showResult, setShowResult] = useState(false)
    const intervalRef = useRef<number | null>(null)
    const { playTurn, submitting, serverError } = useGameTurn(gameId, userId)

    useEffect(() => {
        return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
    }, [])

    const roll = useCallback(async () => {
        if (rolling || submitting || (!sessionId && !isDemo)) return

        setRolling(true)
        setShowResult(false)

        try {
            const result = await playTurn(difficulty, sessionId, isDemo)
            let count = 0
            const totalSteps = 20

            intervalRef.current = window.setInterval(() => {
                setDice(Array(numDice).fill(0).map(() => Math.floor(Math.random() * 6) + 1))
                count++

                if (count > totalSteps) {
                    if (intervalRef.current) window.clearInterval(intervalRef.current)

                    if (result?.success && result.won) {
                        setDice(Array(numDice).fill(6))
                    } else {
                        let finalDice: number[]
                        let sum = 0
                        do {
                            finalDice = Array(numDice).fill(0).map(() => Math.floor(Math.random() * 6) + 1)
                            sum = finalDice.reduce((a, b) => a + b, 0)
                        } while (sum === maxScore)
                        setDice(finalDice)
                    }

                    setRolling(false)
                    setShowResult(true)
                    setTimeout(() => onFinish(result), 2500)
                }
            }, 100)
        } catch (err) {
            setRolling(false)
            if (intervalRef.current) window.clearInterval(intervalRef.current)
            onFinish({ success: false, won: false })
        }
    }, [rolling, submitting, playTurn, onFinish, difficulty, numDice, maxScore, sessionId, isDemo])

    const currentSum = dice.reduce((a, b) => a + b, 0)

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-sm mx-auto">
            <div className="mb-8 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <Dice5 className="w-5 h-5" style={{ color: primaryColor }} />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Prueba de Suerte</span>
                </div>
                <h2 className="text-2xl font-black italic text-gray-900 uppercase tracking-tighter">
                    Lanza para <span style={{ color: primaryColor }}>Ganar</span>
                </h2>
            </div>

            {serverError && (
                <div className="mb-4 w-full rounded-xl border border-red-500/20 bg-red-50 px-4 py-2 text-[10px] font-black text-red-600 text-center uppercase tracking-widest leading-tight">
                    {serverError}
                </div>
            )}

            <div className="flex items-center justify-center gap-4 mb-12 w-full">
                {dice.map((value, index) => (
                    <Die key={index} value={value} rolling={rolling} primaryColor={primaryColor} />
                ))}
            </div>

            <div className="h-12 flex items-center justify-center mb-8">
                {showResult && !rolling && (
                    <div className="bg-gray-50 border border-gray-100 px-6 py-2 rounded-2xl">
                        <p className="text-2xl font-black italic tracking-tight text-gray-900 uppercase">Suma: {currentSum}</p>
                    </div>
                )}
            </div>

            <div className="w-full space-y-4">
                <button
                    onClick={roll}
                    disabled={rolling || submitting}
                    className="relative w-full h-20 rounded-[2rem] border-none cursor-pointer overflow-hidden transition-all active:scale-95 disabled:opacity-50 shadow-lg"
                    style={{ backgroundColor: primaryColor }}
                >
                    <div className="relative z-10 flex items-center justify-center gap-3">
                        <Fuel className={`w-6 h-6 text-white ${rolling || submitting ? 'animate-spin' : ''}`} />
                        <span className="text-lg font-black uppercase italic tracking-widest text-white">
                            {rolling || submitting ? 'PROCESANDO...' : '¡LANZAR DADOS!'}
                        </span>
                    </div>
                </button>
                <p className="text-center text-[9px] font-bold uppercase tracking-widest text-gray-400">
                    {rolling ? 'Los dados están en el aire' : `Necesitas un ${maxScore} para ganar`}
                </p>
            </div>
        </div>
    )
})