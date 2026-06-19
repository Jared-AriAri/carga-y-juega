import { useCallback, useState } from 'react'
import { supabase } from '../../../../lib/supabase'

type PlayGameTurnResponse = {
    success: boolean
    won?: boolean
    result?: string
    reward?: any
    error?: string
    alreadyPlayed?: boolean
}

export const useGameTurn = (gameId: string, userId: string) => {
    const [submitting, setSubmitting] = useState(false)
    const [serverError, setServerError] = useState<string | null>(null)

    const playTurn = useCallback(
        async (difficulty: string, sessionId: string, isDemo: boolean = false, outcome?: 'won' | 'lost') => {
            if (isDemo) {
                const winThreshold = difficulty === 'facil' ? 0.8 : difficulty === 'media' ? 0.4 : 0.1
                const isWinner = Math.random() < winThreshold

                let finalWon = false
                if (outcome === 'won') {
                    finalWon = true
                } else if (outcome === 'lost') {
                    finalWon = false
                } else {
                    finalWon = isWinner
                }

                return {
                    success: true,
                    won: finalWon,
                    result: finalWon ? 'won' : 'lost',
                    reward: finalWon ? {
                        id: 'demo-prize',
                        title: 'PREMIO DE PRUEBA (DEMO)',
                        code: 'DEMO-2026',
                        image_url: '/images/logo.jpg',
                        instructions: 'MODO DEMO: Este código no es real.'
                    } : null
                }
            }

            if (!sessionId) {
                setServerError('SESIÓN INVÁLIDA')
                return { success: false, error: 'SESIÓN INVÁLIDA' }
            }

            setSubmitting(true)
            setServerError(null)

            try {
                const { data, error } = await supabase.functions.invoke<PlayGameTurnResponse>(
                    'play-game-turn',
                    {
                        body: {
                            userId: userId || 'demo-user',
                            gameId: gameId || 'demo-game',
                            sessionId,
                            isDemo,
                            difficulty: difficulty === 'facil' ? 'easy' : difficulty === 'media' ? 'medium' : 'hard',
                            outcome
                        },
                    }
                )

                if (error) throw error

                if (!data || data.success === false) {
                    const errorMsg = data?.error || 'ERROR AL PROCESAR'
                    setServerError(errorMsg.toUpperCase())
                    return data
                }

                return data
            } catch (err: any) {
                setServerError('ERROR DE CONEXIÓN')
                throw new Error(err?.message || 'ERROR DE CONEXIÓN')
            } finally {
                setSubmitting(false)
            }
        },
        [gameId, userId]
    )

    return {
        playTurn,
        submitting,
        serverError,
    }
}