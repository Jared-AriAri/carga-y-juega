import React, { useCallback, useState, useRef, useEffect, memo } from 'react'
import { Coins, Zap } from 'lucide-react'
import { useGameTurn } from './useGameTurn'

interface SlotsProps {
    gameId: string;
    userId: string;
    sessionId: string;
    onFinish: (result: any) => void;
    primaryColor: string;
    secondaryColor: string;
    difficulty?: 'facil' | 'media' | 'dificil';
    logoUrl?: string;
    isDemo?: boolean;
}

const SLOT_ICONS = [
    { symbol: 'cherry', color: '#EF4444', char: '🍒' },
    { symbol: 'lemon', color: '#F59E0B', char: '🍋' },
    { symbol: 'bell', color: '#F59E0B', char: '🔔' },
    { symbol: 'jackpot', color: '#006847', char: null },
    { symbol: 'seven', color: '#EE3D43', char: '7️⃣' },
    { symbol: 'clover', color: '#10B981', char: '🍀' },
]

const Slot = memo(({ iconIndex, spinning, logoUrl }: { iconIndex: number; spinning: boolean; logoUrl?: string }) => {
    const icon = SLOT_ICONS[iconIndex]
    const isJackpot = icon.symbol === 'jackpot'
    const finalLogo = logoUrl || 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Pemex_Logo.svg/1200px-Pemex_Logo.svg.png'

    return (
        <div
            className={`flex h-24 w-20 sm:h-32 sm:w-24 items-center justify-center rounded-2xl border-4 transition-all duration-75 transform-gpu ${spinning ? 'scale-95 animate-pulse opacity-80' : 'scale-100 opacity-100'}`}
            style={{
                backgroundColor: 'rgba(0,0,0,0.03)',
                borderColor: spinning ? 'rgba(0,0,0,0.05)' : `${icon.color}40`,
                boxShadow: !spinning ? `0 4px 12px rgba(0,0,0,0.05)` : 'none',
            }}
        >
            {isJackpot ? (
                <img
                    src={finalLogo}
                    alt="Jackpot"
                    className={`h-12 w-12 sm:h-16 sm:w-16 object-contain transition-all ${spinning ? 'blur-[1px] scale-110' : 'scale-100'}`}
                />
            ) : (
                <span className={`text-4xl sm:text-5xl transition-all ${spinning ? 'blur-[2px] scale-110' : 'scale-100'}`}>
                    {icon.char}
                </span>
            )}
        </div>
    )
})

export const SlotsGame = memo(function SlotsGame({
    gameId,
    userId,
    sessionId,
    onFinish,
    primaryColor,
    secondaryColor,
    difficulty = 'media',
    logoUrl,
    isDemo = false
}: SlotsProps) {
    const [spinning, setSpinning] = useState(false)
    const [reels, setReels] = useState([0, 3, 5])
    const intervalRef = useRef<number | null>(null)
    const { playTurn, submitting, serverError } = useGameTurn(gameId, userId)

    useEffect(() => {
        return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
    }, [])

    const pull = useCallback(async () => {
        if (spinning || submitting || (!sessionId && !isDemo)) return
        setSpinning(true)

        try {
            const result = await playTurn(difficulty, sessionId, isDemo)
            const steps = difficulty === 'dificil' ? 45 : 35
            let count = 0

            intervalRef.current = window.setInterval(() => {
                setReels([
                    Math.floor(Math.random() * 6),
                    Math.floor(Math.random() * 6),
                    Math.floor(Math.random() * 6),
                ])
                count++

                if (count > steps) {
                    if (intervalRef.current) clearInterval(intervalRef.current)

                    if (result?.success && result.won) {
                        const winIdx = 3
                        setReels([winIdx, winIdx, winIdx])
                    } else {
                        let r1 = Math.floor(Math.random() * 6), r2 = Math.floor(Math.random() * 6), r3 = Math.floor(Math.random() * 6)
                        if (r1 === r2 && r2 === r3) r3 = (r3 + 1) % 6
                        setReels([r1, r2, r3])
                    }

                    setSpinning(false)
                    setTimeout(() => onFinish(result), 2000)
                }
            }, 60)
        } catch (err) {
            setSpinning(false)
            if (intervalRef.current) clearInterval(intervalRef.current)
            onFinish({ success: false, won: false })
        }
    }, [spinning, submitting, playTurn, onFinish, difficulty, sessionId, isDemo])

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-md mx-auto">
            <div className="mb-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <Coins className="w-5 h-5" style={{ color: primaryColor }} />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
                        Slots Clásico
                    </span>
                </div>
                <h2 className="text-2xl font-black italic text-gray-900 uppercase tracking-tighter">
                    Tragamonedas <span style={{ color: primaryColor }}>Pro</span>
                </h2>
            </div>

            {serverError && (
                <div className="mb-4 w-full rounded-xl border border-red-500/20 bg-red-50 px-4 py-2 text-[10px] font-black text-red-600 text-center uppercase tracking-widest leading-tight">
                    {serverError}
                </div>
            )}

            <div
                className="relative rounded-[3rem] border-4 p-6 shadow-xl mb-10 overflow-hidden w-full max-w-sm bg-gray-50"
                style={{ borderColor: 'rgba(0,0,0,0.05)' }}
            >
                <div className="relative flex items-center justify-between gap-2">
                    <Slot iconIndex={reels[0]} spinning={spinning} logoUrl={logoUrl} />
                    <Slot iconIndex={reels[1]} spinning={spinning} logoUrl={logoUrl} />
                    <Slot iconIndex={reels[2]} spinning={spinning} logoUrl={logoUrl} />
                </div>
            </div>

            <div className="w-full max-w-sm space-y-6">
                <button
                    onClick={pull}
                    disabled={spinning || submitting}
                    className="relative h-20 w-full overflow-hidden rounded-[2rem] transition-all active:scale-95 disabled:opacity-50 border-none cursor-pointer shadow-lg"
                    style={{ backgroundColor: primaryColor }}
                >
                    <div className="flex h-full w-full items-center justify-center gap-3 text-lg font-black uppercase tracking-[0.2em] text-white italic">
                        <Zap className={`w-6 h-6 text-yellow-400 fill-yellow-400 ${spinning || submitting ? 'animate-pulse' : ''}`} />
                        {spinning || submitting ? 'PROCESANDO...' : '¡JUGAR AHORA!'}
                    </div>
                </button>

                <p className="text-center text-[9px] font-bold text-gray-400 uppercase tracking-[0.3em]">
                    {spinning ? 'Alinea 3 figuras iguales' : 'Alinea 3 para ganar'}
                </p>
            </div>
        </div>
    )
})