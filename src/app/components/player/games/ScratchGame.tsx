import React, { useEffect, useRef, useState, memo } from 'react'
import { Ticket, Fuel, XCircle, Trophy } from 'lucide-react'
import { useGameTurn } from './useGameTurn'

interface ScratchGameProps {
    gameId: string;
    userId: string;
    sessionId: string;
    onFinish: (result: any) => void;
    primaryColor: string;
    secondaryColor: string;
    difficulty?: 'facil' | 'media' | 'dificil';
    isDemo?: boolean;
}

export const ScratchGame = memo(function ScratchGame({
    gameId,
    userId,
    sessionId,
    onFinish,
    primaryColor,
    secondaryColor,
    difficulty = 'media',
    isDemo = false
}: ScratchGameProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const scratchedRef = useRef(0)
    const [scratching, setScratching] = useState(false)
    const [revealed, setRevealed] = useState(false)
    const [gameResult, setGameResult] = useState<any>(null)

    const { playTurn, submitting, serverError } = useGameTurn(gameId, userId)

    const isEasy = difficulty === 'facil'
    const isHard = difficulty === 'dificil'

    useEffect(() => {
        let mounted = true
        const initGame = async () => {
            if (!gameResult && !submitting && (sessionId || isDemo)) {
                try {
                    const res = await playTurn(difficulty, sessionId, isDemo)
                    if (mounted) setGameResult(res)
                } catch (e) {
                    onFinish({ success: false, won: false })
                }
            }
        }
        initGame()
        return () => { mounted = false }
    }, [sessionId, difficulty, isDemo])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
        gradient.addColorStop(0, primaryColor)
        gradient.addColorStop(1, secondaryColor)

        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        ctx.fillStyle = 'rgba(255,255,255,0.2)'
        for (let i = 0; i < canvas.width; i += 15) {
            for (let j = 0; j < canvas.height; j += 15) {
                ctx.beginPath()
                ctx.arc(i, j, 1.2, 0, Math.PI * 2)
                ctx.fill()
            }
        }

        ctx.fillStyle = '#FFFFFF'
        ctx.font = '900 18px sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(isEasy ? '¡RASPA AQUÍ!' : 'DESCUBRE TU PREMIO', canvas.width / 2, canvas.height / 2)
    }, [primaryColor, secondaryColor, isEasy])

    const scratch = (x: number, y: number) => {
        const canvas = canvasRef.current
        if (!canvas || revealed || !gameResult) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const rect = canvas.getBoundingClientRect()
        const scaleX = canvas.width / rect.width
        const scaleY = canvas.height / rect.height
        const cx = (x - rect.left) * scaleX
        const cy = (y - rect.top) * scaleY

        ctx.globalCompositeOperation = 'destination-out'
        ctx.beginPath()
        ctx.arc(cx, cy, isEasy ? 45 : isHard ? 20 : 30, 0, Math.PI * 2)
        ctx.fill()

        scratchedRef.current += 1
        const threshold = isEasy ? 40 : isHard ? 120 : 80

        if (scratchedRef.current > threshold && !revealed) {
            setRevealed(true)
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            setTimeout(() => {
                onFinish(gameResult)
            }, 2000)
        }
    }

    const isWinner = gameResult?.success && gameResult?.won

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-sm mx-auto bg-white">
            <div className="mb-8 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <Ticket className="w-5 h-5" style={{ color: primaryColor }} />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
                        Rasca y Gana Instantáneo
                    </span>
                </div>
                <h2 className="text-2xl font-black italic text-gray-900 uppercase tracking-tighter">
                    Suerte <span style={{ color: primaryColor }}>Servicio Mundial</span>
                </h2>
            </div>

            {serverError && (
                <div className="mb-4 w-full rounded-xl border border-red-500/20 bg-red-50 px-4 py-2 text-[10px] font-black text-red-600 text-center uppercase tracking-widest leading-tight">
                    {serverError}
                </div>
            )}

            <div className="relative h-[240px] w-full max-w-[320px] overflow-hidden rounded-[2.5rem] border-8 border-gray-100 bg-gray-50 shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center bg-white text-center p-4">
                    {gameResult ? (
                        isWinner ? (
                            <div className="flex flex-col items-center animate-in zoom-in duration-500">
                                <Trophy className="w-12 h-12 text-emerald-500 mb-2" />
                                <p className="text-emerald-500 font-black text-[10px] tracking-widest uppercase mb-1">¡Felicidades!</p>
                                <p className="text-gray-900 font-black text-xl uppercase tracking-tight leading-tight">
                                    {gameResult.reward?.title || 'PREMIO SORPRESA'}
                                </p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center animate-in zoom-in duration-500">
                                <XCircle className="text-red-500 w-12 h-12 mb-2" />
                                <p className="text-gray-400 font-black text-[10px] tracking-widest uppercase mb-1">Resultado</p>
                                <p className="text-gray-900 font-black text-xl tracking-tighter uppercase">Sigue Participando</p>
                            </div>
                        )
                    ) : (
                        <div className="flex flex-col items-center gap-2">
                            <Fuel className="w-8 h-8 text-gray-200 animate-spin" />
                            <span className="text-gray-300 text-[10px] font-black uppercase tracking-[0.2em]">Validando...</span>
                        </div>
                    )}
                </div>

                <canvas
                    ref={canvasRef}
                    width={320}
                    height={240}
                    className={`absolute inset-0 w-full h-full touch-none cursor-crosshair transition-opacity duration-700 ${revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                    onMouseMove={(e) => scratching && scratch(e.clientX, e.clientY)}
                    onMouseDown={() => setScratching(true)}
                    onMouseUp={() => setScratching(false)}
                    onMouseLeave={() => setScratching(false)}
                    onTouchMove={(e) => {
                        if (e.cancelable) e.preventDefault()
                        scratch(e.touches[0].clientX, e.touches[0].clientY)
                    }}
                    onTouchStart={() => setScratching(true)}
                    onTouchEnd={() => setScratching(false)}
                />
            </div>

            <div className="mt-10 space-y-2 text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">
                    {revealed ? '¡RESULTADO REVELADO!' : 'DESLIZA PARA DESCUBRIR'}
                </p>
                <div className="h-1.5 w-12 rounded-full mx-auto" style={{ backgroundColor: primaryColor, opacity: 0.2 }} />
            </div>
        </div>
    )
})