import React, { useEffect, useRef, useState, memo } from 'react'
import { BrainCircuit, Timer } from 'lucide-react'
import { useGameTurn } from './useGameTurn'

interface TriviaProps {
    gameId: string;
    userId: string;
    sessionId: string;
    onFinish: (result: any) => void;
    primaryColor: string;
    secondaryColor: string;
    difficulty?: 'facil' | 'media' | 'dificil';
    isDemo?: boolean;
}

const TRIVIA_QUESTIONS = [
    { q: '¿Qué país es el mayor productor de petróleo del mundo?', options: ['Arabia Saudita', 'Estados Unidos', 'Rusia', 'China'], correct: 1 },
    { q: '¿Qué significa la sigla PEMEX?', options: ['Petróleo Mexicano', 'Petróleos Mexicanos', 'Petroquímica de México', 'Petrolera Mexica'], correct: 1 },
    { q: '¿En qué año se expropió el petróleo en México?', options: ['1938', '1940', '1925', '1952'], correct: 0 },
    { q: '¿Cuál es el octanaje de la gasolina Magna?', options: ['87 octanos', '92 octanos', '95 octanos', '85 octanos'], correct: 0 },
    { q: '¿Cuál es el octanaje de la gasolina Premium?', options: ['87 octanos', '92 octanos', '95 octanos', '98 octanos'], correct: 1 },
    { q: '¿Qué tipo de energía es el petróleo?', options: ['Renovable', 'No renovable', 'Limpiadora', 'Sintética'], correct: 1 },
    { q: '¿Cuál es el color oficial de PEMEX?', options: ['Azul y Rojo', 'Verde y Rojo', 'Verde y Blanco', 'Rojo y Blanco'], correct: 1 },
]

export const TriviaGame = memo(function TriviaGame({
    gameId,
    userId,
    sessionId,
    onFinish,
    primaryColor,
    secondaryColor,
    difficulty = 'media',
    isDemo = false
}: TriviaProps) {
    const isHard = difficulty === 'dificil'
    const isMedium = difficulty === 'media'
    const initialTime = isHard ? 5 : isMedium ? 10 : 15

    const [question] = useState(() => TRIVIA_QUESTIONS[Math.floor(Math.random() * TRIVIA_QUESTIONS.length)])
    const [selected, setSelected] = useState<number | null>(null)
    const [answered, setAnswered] = useState(false)
    const [timeLeft, setTimeLeft] = useState(initialTime)

    const timerRef = useRef<number | null>(null)
    const { playTurn, submitting, serverError } = useGameTurn(gameId, userId)

    const isUrgent = timeLeft <= 3 && !answered

    useEffect(() => {
        if (answered) return
        timerRef.current = window.setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    if (timerRef.current) clearInterval(timerRef.current)
                    if (!answered) handleTimeOut()
                    return 0
                }
                return prev - 1
            })
        }, 1000)
        return () => { if (timerRef.current) clearInterval(timerRef.current) }
    }, [answered])

    const handleTimeOut = async () => {
        if (answered) return
        setAnswered(true)
        try {
            const result = await playTurn(difficulty, sessionId, isDemo)
            setTimeout(() => onFinish(result), 2000)
        } catch (e) {
            onFinish({ success: false, won: false })
        }
    }

    const handleAnswer = async (idx: number) => {
        if (answered || submitting || (!sessionId && !isDemo)) return
        setSelected(idx)
        setAnswered(true)
        if (timerRef.current) clearInterval(timerRef.current)

        const isCorrect = idx === question.correct

        if (!isCorrect) {
            setTimeout(() => onFinish({ success: true, won: false, result: 'lost' }), 2000)
            return
        }

        try {
            const res = await playTurn(difficulty, sessionId, isDemo)
            setTimeout(() => onFinish(res), 2500)
        } catch (e) {
            onFinish({ success: false, won: false })
        }
    }

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-sm mx-auto">
            <div className="w-full flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5" style={{ color: secondaryColor }} />
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Modo Trivia</span>
                        <span className="text-[10px] font-bold uppercase" style={{ color: primaryColor }}>
                            Expert
                        </span>
                    </div>
                </div>

                <div
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border-2 transition-all duration-300 ${isUrgent ? 'animate-pulse' : ''}`}
                    style={{
                        background: isUrgent ? 'rgba(239,68,68,0.1)' : 'rgba(0,0,0,0.05)',
                        borderColor: isUrgent ? '#EF4444' : 'rgba(0,0,0,0.1)'
                    }}
                >
                    <Timer className="w-4 h-4" style={{ color: isUrgent ? '#EF4444' : '#111111' }} />
                    <span className="font-mono text-sm font-black" style={{ color: isUrgent ? '#EF4444' : '#111111' }}>
                        {timeLeft}s
                    </span>
                </div>
            </div>

            {serverError && (
                <div className="mb-4 w-full rounded-xl border border-red-500/20 bg-red-50 px-4 py-2 text-[10px] font-black text-red-600 text-center uppercase tracking-widest leading-tight">
                    {serverError}
                </div>
            )}

            <div
                className="w-full rounded-[2rem] border p-6 shadow-xl relative overflow-hidden text-center mb-8 bg-white"
                style={{ borderColor: 'rgba(0,0,0,0.08)' }}
            >
                <div className="absolute top-0 left-0 h-1.5 w-full opacity-50" style={{ background: `linear-gradient(90deg, transparent, ${primaryColor}, transparent)` }} />
                <p className="text-xl font-black leading-tight italic uppercase tracking-tight text-gray-900">
                    {question.q}
                </p>
            </div>

            <div className="flex w-full flex-col gap-3">
                {question.options.map((opt, i) => {
                    const isCorrect = i === question.correct
                    const isSelected = i === selected

                    let borderColor = 'rgba(0,0,0,0.08)'
                    let bgColor = '#FFFFFF'
                    let opacity = 1

                    if (answered) {
                        if (isCorrect) {
                            borderColor = '#10B981'
                            bgColor = 'rgba(16,185,129,0.05)'
                        } else if (isSelected) {
                            borderColor = '#EF4444'
                            bgColor = 'rgba(239,68,68,0.05)'
                        } else {
                            opacity = 0.4
                        }
                    }

                    return (
                        <button
                            key={i}
                            onClick={() => handleAnswer(i)}
                            disabled={answered || submitting}
                            className="w-full rounded-2xl border p-4 text-left transition-all duration-200 relative overflow-hidden active:scale-95 disabled:active:scale-100 cursor-pointer bg-transparent shadow-sm p-0 m-0"
                            style={{ backgroundColor: bgColor, borderColor: borderColor, opacity }}
                        >
                            <div className="flex items-center gap-4 p-4">
                                <div
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black border transition-colors"
                                    style={{
                                        backgroundColor: answered && isCorrect ? '#10B981' : 'rgba(0,0,0,0.03)',
                                        color: answered && isCorrect ? '#FFFFFF' : '#111111',
                                        borderColor: answered && isCorrect ? '#10B981' : 'rgba(0,0,0,0.08)'
                                    }}
                                >
                                    {String.fromCharCode(65 + i)}
                                </div>
                                <span className="text-sm font-bold uppercase tracking-tight text-gray-900">{opt}</span>
                            </div>
                        </button>
                    )
                })}
            </div>

            {answered && (
                <div className="mt-8 text-center">
                    {timeLeft === 0 && !selected ? (
                        <p className="text-red-500 font-black uppercase tracking-widest text-lg italic">¡Tiempo Agotado!</p>
                    ) : (selected === question.correct) ? (
                        <p className="text-emerald-500 font-black uppercase tracking-widest text-lg italic">¡Correcto!</p>
                    ) : (
                        <p className="text-red-500 font-black uppercase tracking-widest text-lg italic">¡Incorrecto!</p>
                    )}
                </div>
            )}
        </div>
    )
})