import { useCallback, useState } from 'react'
import { supabase } from '../../../../lib/supabase'

type PlayGameTurnResponse = {
    success: boolean
    won?: boolean
    reward?: any
    error?: string
    alreadyPlayed?: boolean
}

export const useGameTurn = (gameId: string, userId: string) => {
    const [submitting, setSubmitting] = useState(false)
    const [serverError, setServerError] = useState<string | null>(null)

    const playTurn = useCallback(
        async (difficulty: string, sessionId: string) => {
            if (!sessionId) {
                setServerError('SESIÓN INVÁLIDA')
                return
            }

            setSubmitting(true)
            setServerError(null)

            try {
                const { data, error } = await supabase.functions.invoke<PlayGameTurnResponse>(
                    'play-game-turn',
                    {
                        body: {
                            userId,
                            gameId,
                            sessionId,
                            difficulty: difficulty === 'facil' ? 'easy' : difficulty === 'media' ? 'medium' : 'hard'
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
                throw err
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