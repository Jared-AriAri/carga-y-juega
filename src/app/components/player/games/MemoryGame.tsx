import React, { useMemo, useState, memo } from 'react'
import { Brain, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { useGameTurn } from './useGameTurn'

const MEMORY_COLORS = ['#F97316', '#1A1A1A', '#16A34A', '#2563EB', '#D946EF', '#7C3AED', '#EA580C', '#0891B2']

interface MemoryProps {
    gameId: string;
    userId: string;
    sessionId: string;
    onFinish: (result: any) => void;
    primaryColor: string;
    secondaryColor: string;
    difficulty?: 'facil' | 'media' | 'dificil';
    isDemo?: boolean;
}

export const MemoryGame = memo(function MemoryGame({
    gameId,
    userId,
    sessionId,
    primaryColor,
    secondaryColor,
    difficulty = 'media',
    isDemo = false,
    onFinish
}: MemoryProps) {
    const isHard = difficulty === 'dificil'
    const isMedium = difficulty === 'media'

    const pairCount = isHard ? 8 : isMedium ? 6 : 4
    const maxMoves = isHard ? 14 : isMedium ? 18 : 22

    const { playTurn, submitting, serverError } = useGameTurn(gameId, userId)

    const cards = useMemo(() => {
        const colors = MEMORY_COLORS.slice(0, pairCount)
        const pairs = [...colors, ...colors]
        return pairs
            .sort(() => Math.random() - 0.5)
            .map((color, i) => ({ id: i, color }))
    }, [pairCount])

    const [flipped, setFlipped] = useState<number[]>([])
    const [matched, setMatched] = useState<Set<number>>(new Set())
    const [moves, setMoves] = useState(0)
    const [done, setDone] = useState(false)

    const handleFlip = async (id: number) => {
        if (
            done ||
            submitting ||
            (!sessionId && !isDemo) ||
            flipped.length >= 2 ||
            flipped.includes(id) ||
            matched.has(id)
        ) {
            return
        }

        if (moves >= maxMoves) return

        const newFlipped = [...flipped, id]
        setFlipped(newFlipped)

        if (newFlipped.length !== 2) return

        const currentMoves = moves + 1
        setMoves(currentMoves)

        const [a, b] = newFlipped

        if (cards[a].color === cards[b].color) {
            const newMatched = new Set(matched)
            newMatched.add(a)
            newMatched.add(b)

            setMatched(newMatched)
            setFlipped([])

            if (newMatched.size === cards.length) {
                setDone(true)
                try {
                    const result = await playTurn(difficulty, sessionId, isDemo, 'won')
                    setTimeout(() => {
                        onFinish(result)
                    }, 1500)
                } catch (error) {
                    console.error(error)
                    onFinish({
                        success: false,
                        error: true,
                        won: true,
                        reward: null,
                        points: 0
                    })
                }
                return
            }

            if (currentMoves >= maxMoves) {
                setDone(true)
                try {
                    const result = await playTurn(difficulty, sessionId, isDemo, 'lost')
                    setTimeout(() => {
                        onFinish(result)
                    }, 500)
                } catch (error) {
                    console.error(error)
                    onFinish({
                        success: false,
                        error: true,
                        won: false,
                        reward: null,
                        points: 0
                    })
                }
            }

            return
        }

        setTimeout(async () => {
            setFlipped([])

            if (currentMoves >= maxMoves) {
                setDone(true)
                try {
                    const result = await playTurn(difficulty, sessionId, isDemo, 'lost')
                    setTimeout(() => {
                        onFinish(result)
                    }, 500)
                } catch (error) {
                    console.error(error)
                    onFinish({
                        success: false,
                        error: true,
                        won: false,
                        reward: null,
                        points: 0
                    })
                }
            }
        }, 1000)
    }

    const cols = isHard ? 4 : 3
    const rows = Math.ceil((pairCount * 2) / cols)

    return (
        <div className="flex-1 flex flex-col min-h-0 w-full max-w-md mx-auto px-4 py-3">
            <div className="text-center shrink-0 mb-4">
                <div className="flex items-center justify-center gap-2 mb-1">
                    <Brain className="w-3.5 h-3.5 text-[#F97316]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#6B7280]">
                        Ciclo Cognitivo
                    </span>
                </div>
                <h2 className="text-2xl font-black italic text-[#1A1A1A] uppercase tracking-tighter">
                    Memoria <span style={{ color: '#F97316' }}>Master</span>
                </h2>
            </div>

            {serverError && (
                <div className="mb-3 w-full rounded-2xl border-2 border-[#DC2626]/20 bg-red-50 px-4 py-2.5 text-[10px] font-black text-[#DC2626] text-center uppercase tracking-widest leading-tight shrink-0">
                    {serverError}
                </div>
            )}

            <div className="flex w-full items-center justify-between px-8 py-4 rounded-[2rem] border border-[#E5E7EB] bg-white mb-6 shadow-sm shrink-0">
                <div className="flex flex-col text-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#6B7280]">Movimientos</span>
                    <span className="text-xl font-black text-[#1A1A1A] italic">
                        {moves}<span className="text-[10px] opacity-30 ml-1 not-italic">/ {maxMoves}</span>
                    </span>
                </div>
                <div className="h-10 w-px bg-[#F3F4F6]" />
                <div className="flex flex-col text-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#6B7280]">Parejas</span>
                    <span className="text-xl font-black text-[#1A1A1A] italic">
                        {matched.size / 2}<span className="text-[10px] opacity-30 ml-1 not-italic">/ {pairCount}</span>
                    </span>
                </div>
            </div>

            <div
                className="flex-1 min-h-0 w-full grid gap-3"
                style={{
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
                    gridTemplateRows: `repeat(${rows}, 1fr)`,
                }}
            >
                {cards.map((card) => {
                    const isFlipped = flipped.includes(card.id) || matched.has(card.id)

                    return (
                        <button
                            key={card.id}
                            onClick={() => handleFlip(card.id)}
                            disabled={done || submitting}
                            className="w-full h-full rounded-2xl transition-all duration-500 relative border-none cursor-pointer p-0 bg-transparent"
                            style={{
                                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                                transformStyle: 'preserve-3d',
                                perspective: '1000px',
                            }}
                        >
                            <div
                                className={`absolute inset-0 flex items-center justify-center rounded-2xl transition-opacity duration-300 transform-gpu ${isFlipped ? 'opacity-0 scale-90' : 'opacity-100 scale-100'} border-4 bg-[#F3F4F6] border-[#E5E7EB] shadow-sm`}
                                style={{ backfaceVisibility: 'hidden' }}
                            >
                                <img
                                    src="/images/logo.jpg"
                                    alt="Servicio"
                                    className="w-10 h-10 object-contain rounded-xl opacity-80"
                                />
                            </div>

                            <div
                                className={`absolute inset-0 flex items-center justify-center rounded-2xl transition-opacity duration-300 ${isFlipped ? 'opacity-100 shadow-lg' : 'opacity-0'}`}
                                style={{
                                    transform: 'rotateY(180deg)',
                                    backfaceVisibility: 'hidden',
                                    backgroundColor: card.color,
                                    boxShadow: isFlipped ? `0 12px 24px ${card.color}44` : 'none'
                                }}
                            >
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                        </button>
                    )
                })}
            </div>

            <div className="shrink-0 pt-6 pb-2 flex flex-col items-center gap-3">
                <p className="text-[9px] font-black uppercase tracking-[0.5em] text-[#6B7280] text-center">
                    {submitting ? 'VALIDANDO RESULTADO...' : done ? 'OPERACIÓN FINALIZADA' : 'ENCUENTRA LAS PAREJAS'}
                </p>
                <div className="h-1.5 w-16 rounded-full bg-[#F3F4F6] overflow-hidden">
                    <motion.div
                        className="h-full bg-[#F97316]"
                        initial={{ width: "0%" }}
                        animate={{ width: submitting ? "100%" : "30%" }}
                        transition={{ duration: submitting ? 2 : 0.5 }}
                    />
                </div>
            </div>
        </div>
    )
})