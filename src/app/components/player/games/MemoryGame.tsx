import React, { useMemo, useState, memo, useEffect } from 'react'
import { Activity, Brain, Fuel, Zap } from 'lucide-react'
import { useGameTurn } from './useGameTurn'

const MEMORY_COLORS = ['#EF4444', '#00C2FF', '#10B981', '#F59E0B', '#FF2FBF', '#7B61FF', '#84CC16', '#F97316']

interface MemoryProps {
    gameId: string;
    userId: string;
    sessionId: string;
    onFinish: (result: any) => void;
    primaryColor: string;
    secondaryColor: string;
    difficulty?: 'facil' | 'media' | 'dificil';
}

export const MemoryGame = memo(function MemoryGame({
    gameId,
    userId,
    sessionId,
    primaryColor,
    secondaryColor,
    difficulty = 'media',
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
        if (done || submitting || flipped.length >= 2 || flipped.includes(id) || matched.has(id)) return

        const newFlipped = [...flipped, id]
        setFlipped(newFlipped)

        if (newFlipped.length === 2) {
            const currentMoves = moves + 1
            setMoves(currentMoves)
            const [a, b] = newFlipped

            if (cards[a].color === cards[b].color) {
                const newMatched = new Set(matched).add(a).add(b)
                setMatched(newMatched)
                setFlipped([])

                if (newMatched.size === cards.length) {
                    setDone(true)
                    try {
                        const result = await playTurn(difficulty, sessionId)
                        setTimeout(() => onFinish(result), 1500)
                    } catch (e) {
                        onFinish({ success: false, won: false })
                    }
                }
            } else {
                setTimeout(async () => {
                    if (currentMoves >= maxMoves) {
                        setDone(true)
                        try {
                            const result = await playTurn(difficulty, sessionId)
                            setTimeout(() => onFinish(result), 1500)
                        } catch (e) {
                            onFinish({ success: false, won: false })
                        }
                    } else {
                        setFlipped([])
                    }
                }, 1000)
            }
        }
    }

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-md mx-auto">
            <div className="mb-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <Brain className="w-4 h-4" style={{ color: primaryColor }} />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
                        Entrenamiento Mental
                    </span>
                </div>
                <h2 className="text-2xl font-black italic text-gray-900 uppercase tracking-tighter">
                    Memoria <span style={{ color: primaryColor }}>Pro</span>
                </h2>
            </div>

            {serverError && (
                <div className="mb-4 w-full rounded-xl border border-red-500/20 bg-red-50 px-4 py-2 text-[10px] font-black text-red-600 text-center uppercase tracking-widest">
                    {serverError}
                </div>
            )}

            <div className="flex w-full items-center justify-between px-6 py-4 rounded-3xl border border-gray-100 bg-white mb-6 shadow-sm">
                <div className="flex flex-col text-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Movimientos</span>
                    <span className="text-lg font-black text-gray-900">
                        {moves}<span className="text-[10px] opacity-30 ml-1">/ {maxMoves}</span>
                    </span>
                </div>
                <div className="h-8 w-px bg-gray-100" />
                <div className="flex flex-col text-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Parejas</span>
                    <span className="text-lg font-black text-gray-900">
                        {matched.size / 2}<span className="text-[10px] opacity-30 ml-1">/ {pairCount}</span>
                    </span>
                </div>
            </div>

            <div className={`grid w-full gap-3 mb-8 ${isHard ? 'grid-cols-4' : 'grid-cols-3'}`}>
                {cards.map((card) => {
                    const isFlipped = flipped.includes(card.id) || matched.has(card.id)
                    const isMatched = matched.has(card.id)

                    return (
                        <button
                            key={card.id}
                            onClick={() => handleFlip(card.id)}
                            disabled={done || submitting}
                            className="aspect-square rounded-2xl transition-all duration-500 relative perspective-1000 border-none cursor-pointer shadow-sm p-0"
                            style={{
                                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                                transformStyle: 'preserve-3d',
                            }}
                        >
                            <div
                                className={`absolute inset-0 flex items-center justify-center rounded-2xl border border-gray-200 bg-slate-50 ${isFlipped ? 'opacity-0' : 'opacity-100'}`}
                                style={{ backfaceVisibility: 'hidden' }}
                            >
                                <Fuel className="w-6 h-6 text-gray-300" />
                            </div>

                            <div
                                className={`absolute inset-0 flex items-center justify-center rounded-2xl ${isFlipped ? 'opacity-100' : 'opacity-0'}`}
                                style={{
                                    transform: 'rotateY(180deg)',
                                    backfaceVisibility: 'hidden',
                                    backgroundColor: card.color,
                                    boxShadow: isFlipped ? `0 8px 20px ${card.color}44` : 'none'
                                }}
                            >
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                        </button>
                    )
                })}
            </div>

            <div className="mt-auto flex flex-col items-center gap-4">
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-400 text-center">
                    {submitting ? 'VALIDANDO RESULTADO...' : done ? 'PARTIDA TERMINADA' : 'ENCUENTRA LAS PAREJAS'}
                </p>
                <div className="h-1.5 w-12 rounded-full" style={{ backgroundColor: primaryColor, opacity: 0.2 }} />
            </div>
        </div>
    )
})