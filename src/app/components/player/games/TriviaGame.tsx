import React, { useEffect, useRef, useState, memo } from 'react'
import { BrainCircuit, Timer, CheckCircle, XCircle } from 'lucide-react'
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
    { q: '¿Cuál es el río más largo del mundo?', options: ['Amazonas', 'Nilo', 'Misisipi', 'Yangtsé'], correct: 0 },
    { q: '¿Quién pintó la Mona Lisa?', options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Claude Monet'], correct: 2 },
    { q: '¿Cuál es el planeta más grande del sistema solar?', options: ['Tierra', 'Marte', 'Júpiter', 'Saturno'], correct: 2 },
    { q: '¿En qué año comenzó la Segunda Guerra Mundial?', options: ['1914', '1939', '1945', '1918'], correct: 1 },
    { q: '¿Cuál es el elemento químico más abundante en el universo?', options: ['Oxígeno', 'Hidrógeno', 'Carbono', 'Nitrógeno'], correct: 1 },
    { q: '¿Qué órgano del cuerpo humano produce la insulina?', options: ['Hígado', 'Páncreas', 'Riñón', 'Estómago'], correct: 1 },
    { q: '¿Cuál es la capital de Francia?', options: ['Londres', 'Madrid', 'Berlín', 'París'], correct: 3 },
    { q: '¿Cuántos huesos tiene el cuerpo humano adulto?', options: ['206', '300', '150', '212'], correct: 0 },
    { q: '¿Quién escribió "Cien años de soledad"?', options: ['Mario Vargas Llosa', 'Gabriel García Márquez', 'Julio Cortázar', 'Jorge Luis Borges'], correct: 1 }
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
    const progress = (timeLeft / initialTime) * 100
    const timerColor = isUrgent ? '#EF4444' : timeLeft <= 6 ? '#F59E0B' : primaryColor

    useEffect(() => {
        if (answered) return
        timerRef.current = window.setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    if (timerRef.current) clearInterval(timerRef.current)
                    handleTimeOut()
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
            const res = await playTurn(difficulty, sessionId, isDemo, 'lost')
            setTimeout(() => {
                onFinish(res)
            }, 2000)
        } catch (error) {
            console.error(error)
            onFinish({
                success: false,
                error: true,
                won: false,
                reward: 0,
                points: 0
            })
        }
    }

    const handleAnswer = async (idx: number) => {
        if (answered || submitting || (!sessionId && !isDemo)) return
        setSelected(idx)
        setAnswered(true)
        if (timerRef.current) clearInterval(timerRef.current)

        if (idx !== question.correct) {
            try {
                const res = await playTurn(difficulty, sessionId, isDemo, 'lost')
                setTimeout(() => {
                    onFinish(res)
                }, 2000)
            } catch (error) {
                console.error(error)
                onFinish({
                    success: false,
                    error: true,
                    won: false,
                    reward: 0,
                    points: 0
                })
            }
            return
        }

        try {
            const res = await playTurn(difficulty, sessionId, isDemo, 'won')
            setTimeout(() => onFinish(res), 2500)
        } catch (error) {
            console.error(error)
            onFinish({
                success: false,
                error: true,
                won: true,
                reward: 0,
                points: 0
            })
        }
    }

    return (
        <div className="flex-1 flex flex-col min-h-0 w-full max-w-sm mx-auto px-4 pb-3">
            <div className="shrink-0 pt-4 pr-14 mb-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${primaryColor}18` }}>
                            <BrainCircuit className="w-4 h-4" style={{ color: primaryColor }} />
                        </div>
                        <div>
                            <p className="text-[8px] font-black uppercase tracking-widest text-gray-400 leading-none">Modo Trivia</p>
                            <p className="text-[10px] font-black uppercase leading-none mt-0.5" style={{ color: primaryColor }}>
                                {isHard ? 'Experto' : isMedium ? 'Intermedio' : 'Fácil'}
                            </p>
                        </div>
                    </div>

                    <div
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl border-2 transition-all duration-300 ${isUrgent ? 'animate-pulse' : ''}`}
                        style={{ backgroundColor: `${timerColor}12`, borderColor: `${timerColor}40` }}
                    >
                        <Timer className="w-3.5 h-3.5" style={{ color: timerColor }} />
                        <span className="font-mono text-sm font-black tabular-nums" style={{ color: timerColor }}>
                            {timeLeft}s
                        </span>
                    </div>
                </div>

                <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden mt-3">
                    <div
                        className="h-full rounded-full transition-all duration-1000 ease-linear"
                        style={{ width: `${progress}%`, backgroundColor: timerColor }}
                    />
                </div>
            </div>

            {serverError && (
                <div className="mb-3 shrink-0 w-full rounded-2xl border border-red-200 bg-red-50 px-4 py-2 text-[10px] font-black text-red-600 text-center uppercase tracking-widest">
                    {serverError}
                </div>
            )}

            <div className="shrink-0 mb-4 relative">
                <div
                    className="w-full rounded-3xl border-2 p-5 relative overflow-hidden"
                    style={{ borderColor: `${primaryColor}30`, background: `linear-gradient(135deg, ${primaryColor}08 0%, white 60%)` }}
                >
                    <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: `linear-gradient(90deg, transparent, ${primaryColor}, transparent)` }} />
                    <div className="absolute top-3 right-3 w-12 h-12 rounded-full opacity-5" style={{ backgroundColor: primaryColor }} />
                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-400 mb-2">Pregunta</p>
                    <p className="text-base font-black leading-snug italic uppercase tracking-tight text-gray-900">
                        {question.q}
                    </p>
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-2 min-h-0 justify-center">
                {question.options.map((opt, i) => {
                    const isCorrect = i === question.correct
                    const isSelected = i === selected
                    const isWrong = answered && isSelected && !isCorrect

                    let borderColor = 'rgba(0,0,0,0.08)'
                    let bgColor = '#FFFFFF'
                    let opacity = 1
                    let badgeColor = 'rgba(0,0,0,0.06)'
                    let badgeText = '#374151'

                    if (answered) {
                        if (isCorrect) {
                            borderColor = '#10B981'
                            bgColor = 'rgba(16,185,129,0.06)'
                            badgeColor = '#10B981'
                            badgeText = '#FFFFFF'
                        } else if (isWrong) {
                            borderColor = '#EF4444'
                            bgColor = 'rgba(239,68,68,0.06)'
                            badgeColor = '#EF4444'
                            badgeText = '#FFFFFF'
                        } else {
                            opacity = 0.35
                        }
                    }

                    return (
                        <button
                            key={i}
                            onClick={() => handleAnswer(i)}
                            disabled={answered || submitting}
                            className="w-full rounded-2xl border-2 transition-all duration-200 active:scale-[0.98] disabled:active:scale-100 cursor-pointer text-left"
                            style={{ backgroundColor: bgColor, borderColor, opacity }}
                        >
                            <div className="flex items-center gap-3 px-4 py-3">
                                <div
                                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-[10px] font-black transition-colors"
                                    style={{ backgroundColor: badgeColor, color: badgeText }}
                                >
                                    {answered && isCorrect
                                        ? <CheckCircle className="w-4 h-4" />
                                        : answered && isWrong
                                            ? <XCircle className="w-4 h-4" />
                                            : String.fromCharCode(65 + i)}
                                </div>
                                <span className="text-[12px] font-black uppercase tracking-tight text-gray-900">{opt}</span>
                            </div>
                        </button>
                    )
                })}
            </div>

            <div className="shrink-0 pt-3 h-10 flex items-center justify-center">
                {answered && (
                    <div className="flex items-center gap-2">
                        {timeLeft === 0 && selected === null ? (
                            <>
                                <XCircle className="w-4 h-4 text-red-500" />
                                <p className="text-red-500 font-black uppercase tracking-widest text-sm italic">¡Tiempo Agotado!</p>
                            </>
                        ) : selected === question.correct ? (
                            <>
                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                                <p className="text-emerald-500 font-black uppercase tracking-widest text-sm italic">¡Correcto!</p>
                            </>
                        ) : (
                            <>
                                <XCircle className="w-4 h-4 text-red-500" />
                                <p className="text-red-500 font-black uppercase tracking-widest text-sm italic">¡Incorrecto!</p>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
})