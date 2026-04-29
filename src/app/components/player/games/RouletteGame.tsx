import React, { useCallback, useState, useMemo, memo } from 'react'
import { Fuel, Dices } from 'lucide-react'
import { useGameTurn } from './useGameTurn'

interface RouletteProps {
    gameId: string;
    userId: string;
    sessionId: string;
    onFinish: (result: any) => void;
    primaryColor: string;
    secondaryColor: string;
    difficulty?: 'facil' | 'media' | 'dificil';
    prizes?: any[];
    isDemo?: boolean;
}

export const RouletteGame = memo(function RouletteGame({
    gameId,
    userId,
    sessionId,
    onFinish,
    primaryColor,
    secondaryColor,
    difficulty = 'media',
    prizes = [],
    isDemo = false
}: RouletteProps) {
    const [spinning, setSpinning] = useState(false)
    const [rotation, setRotation] = useState(0)
    const { playTurn, submitting, serverError } = useGameTurn(gameId, userId)

    const WHEEL_COLORS = useMemo(() => [
        primaryColor,
        'rgba(0,0,0,0.05)',
        secondaryColor,
        'rgba(0,0,0,0.05)',
        primaryColor,
        'rgba(0,0,0,0.05)',
        secondaryColor,
        'rgba(0,0,0,0.05)'
    ], [primaryColor, secondaryColor])

    const wheelSegments = useMemo(() => {
        let activePrizes = prizes && prizes.length > 0 ? [...prizes] : []

        if (activePrizes.length === 0) {
            activePrizes = [{ title: 'PREMIO SORPRESA' }]
        } else if (activePrizes.length > 4) {
            activePrizes = activePrizes.sort(() => 0.5 - Math.random()).slice(0, 4)
        }

        const getTitle = (prize: any) => prize?.title || prize?.name || 'PREMIO'

        const p1 = getTitle(activePrizes[0])
        const p2 = getTitle(activePrizes[1 % activePrizes.length])
        const p3 = getTitle(activePrizes[2 % activePrizes.length])
        const p4 = getTitle(activePrizes[3 % activePrizes.length])

        return [
            { name: p1, isPrize: true },
            { name: 'NADA', isPrize: false },
            { name: p2, isPrize: true },
            { name: 'NADA', isPrize: false },
            { name: p3, isPrize: true },
            { name: 'NADA', isPrize: false },
            { name: p4, isPrize: true },
            { name: 'NADA', isPrize: false },
        ]
    }, [prizes])

    const segmentsCount = wheelSegments.length
    const angleStep = 360 / segmentsCount

    const spin = useCallback(async () => {
        if (spinning || submitting || (!sessionId && !isDemo)) return
        setSpinning(true)

        try {
            const result = await playTurn(difficulty, sessionId, isDemo)
            let targetIndex = -1

            if (result?.success && result.won && result.reward) {
                const rewardTitle = result.reward.title || result.reward.name || ''
                const possibleIndices = wheelSegments
                    .map((s, i) => (s.isPrize && s.name.toUpperCase() === rewardTitle.toUpperCase()) ? i : -1)
                    .filter(i => i !== -1)

                if (possibleIndices.length > 0) {
                    targetIndex = possibleIndices[Math.floor(Math.random() * possibleIndices.length)]
                } else {
                    const anyPrizeIndices = wheelSegments.map((s, i) => s.isPrize ? i : -1).filter(i => i !== -1)
                    targetIndex = anyPrizeIndices[Math.floor(Math.random() * anyPrizeIndices.length)] || 0
                }
            } else {
                const lostIndices = wheelSegments.map((s, i) => !s.isPrize ? i : -1).filter(i => i !== -1)
                targetIndex = lostIndices[Math.floor(Math.random() * lostIndices.length)]
            }

            const extraSpins = 8 + Math.floor(Math.random() * 4)
            const centerOffset = angleStep / 2
            const randomJitter = (Math.random() - 0.5) * (angleStep * 0.6)

            const finalRotation = (extraSpins * 360) - (targetIndex * angleStep) - centerOffset + randomJitter

            setRotation((prev) => {
                const currentBase = Math.ceil(prev / 360) * 360
                return currentBase + finalRotation
            })

            setTimeout(() => {
                setSpinning(false)
                onFinish(result)
            }, 4500)
        } catch (err) {
            setSpinning(false)
            onFinish({ success: false, won: false })
        }
    }, [spinning, submitting, playTurn, onFinish, difficulty, wheelSegments, angleStep, sessionId, isDemo])

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-sm mx-auto min-h-0">
            <div className="mb-6 text-center shrink-0">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <Dices className="w-4 h-4" style={{ color: primaryColor }} />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
                        Ruleta de la Suerte
                    </span>
                </div>
                <h2 className="text-2xl font-black italic text-gray-900 uppercase tracking-tighter">
                    Gira y <span style={{ color: primaryColor }}>Gana</span>
                </h2>
            </div>

            {serverError && (
                <div className="mb-4 w-full rounded-xl border border-red-500/20 bg-red-50 px-4 py-2 text-[10px] font-black text-red-600 text-center uppercase tracking-widest leading-tight shrink-0">
                    {serverError}
                </div>
            )}

            <div className="relative mt-4 mb-8 shrink-0">
                <div className="absolute top-0 left-1/2 z-30 -translate-x-1/2 -translate-y-4 drop-shadow-xl">
                    <svg width="32" height="40" viewBox="0 0 24 32">
                        <path d="M12,32 L0,8 L12,0 L24,8 Z" fill="#FFFFFF" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
                    </svg>
                </div>

                <div
                    style={{
                        transform: `rotate(${rotation}deg)`,
                        transition: spinning ? 'transform 4s cubic-bezier(0.15, 0, 0.15, 1)' : 'none',
                    }}
                    className="relative z-10 transition-transform"
                >
                    <svg width="280" height="280" viewBox="0 0 300 300" className="relative drop-shadow-[0_20px_30px_rgba(0,0,0,0.1)] max-w-full h-auto">
                        {wheelSegments.map((segment, i) => {
                            const s = (i * angleStep - 90) * Math.PI / 180
                            const e = ((i + 1) * angleStep - 90) * Math.PI / 180
                            const x1 = 150 + 140 * Math.cos(s)
                            const y1 = 150 + 140 * Math.sin(s)
                            const x2 = 150 + 140 * Math.cos(e)
                            const y2 = 150 + 140 * Math.sin(e)
                            const m = ((i + 0.5) * angleStep - 90) * Math.PI / 180
                            const tx = 150 + 85 * Math.cos(m)
                            const ty = 150 + 85 * Math.sin(m)

                            return (
                                <g key={i}>
                                    <path
                                        d={`M 150 150 L ${x1} ${y1} A 140 140 0 0 1 ${x2} ${y2} Z`}
                                        fill={WHEEL_COLORS[i]}
                                        stroke="rgba(0,0,0,0.05)"
                                        strokeWidth="1"
                                    />
                                    <text
                                        x={tx} y={ty} fill={segment.isPrize ? "#FFFFFF" : "rgba(0,0,0,0.4)"} fontSize="8" fontWeight="900"
                                        textAnchor="middle" dominantBaseline="middle"
                                        transform={`rotate(${(i + 0.5) * angleStep}, ${tx}, ${ty})`}
                                        className="uppercase font-black"
                                    >
                                        {segment.name.length > 15 ? `${segment.name.slice(0, 13)}…` : segment.name}
                                    </text>
                                </g>
                            )
                        })}
                        <circle cx="150" cy="150" r="32" fill="#FFFFFF" stroke="rgba(0,0,0,0.05)" strokeWidth="4" />
                        <circle cx="150" cy="150" r="12" fill={primaryColor} className={spinning ? 'animate-pulse' : ''} />
                    </svg>
                </div>
            </div>

            <div className="w-full space-y-4 shrink-0 mt-auto">
                <button
                    onClick={spin}
                    disabled={spinning || submitting}
                    className="relative w-full h-16 sm:h-20 rounded-[2rem] border-none cursor-pointer overflow-hidden transition-all active:scale-95 disabled:opacity-50 shadow-xl"
                    style={{ backgroundColor: primaryColor }}
                >
                    <div className="relative z-10 flex items-center justify-center gap-3 h-full w-full">
                        <Fuel className={`w-5 h-5 sm:w-6 sm:h-6 text-white ${spinning || submitting ? 'animate-spin' : ''}`} />
                        <span className="text-base sm:text-lg font-black uppercase italic tracking-widest text-white">
                            {spinning || submitting ? 'GIRANDO...' : '¡GIRAR RUEDA!'}
                        </span>
                    </div>
                </button>
            </div>
        </div>
    )
})