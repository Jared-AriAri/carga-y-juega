import React, { useState, useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../../context/AuthContext'
import { useGames } from '../../../hooks/user/useGames'
import { supabase } from '../../../lib/supabase'
import PlayerShell from './PlayerShell'

import WelcomeScreen from './screens/WelcomeScreen'
import ResultWonScreen from './screens/ResultWonScreen'
import PrizeScreen from './screens/PrizeScreen'
import { ResultLostScreen } from './screens/ResultLostScreen'
import ConfirmationScreen from './screens/ConfirmationScreen'

import { RouletteGame } from './games/RouletteGame'
import { SlotsGame } from './games/SlotsGame'
import { TriviaGame } from './games/TriviaGame'
import { MemoryGame } from './games/MemoryGame'
import { DiceGame } from './games/DiceGame'
import { PenaltyGame } from './games/PenaltyGame'
import { ScratchGame } from './games/ScratchGame'
import { ChronoGame } from './games/ChronoGame'

interface PlayerExperienceModalProps {
    isOpen: boolean
    onClose: () => void
    selectedGameId?: string
}

type PlayerStep = 'welcome' | 'playing' | 'celebration' | 'won' | 'lost' | 'already_played' | 'confirmation'

export const PlayerExperienceModal: React.FC<PlayerExperienceModalProps> = ({ isOpen, onClose, selectedGameId }) => {
    const { user } = useAuth()
    const { games, loading } = useGames()

    const [step, setStep] = useState<PlayerStep>('welcome')
    const [activeGame, setActiveGame] = useState<any>(null)
    const [wonPrize, setWonPrize] = useState<any>(null)
    const [sessionId, setSessionId] = useState<string | null>(null)
    const [lastPlayedAt, setLastPlayedAt] = useState<string | null>(null)

    const BRAND = {
        name: "Alcaraz",
        slug: "alcaraz",
        primary: "#006847",
        secondary: "#EE3D43",
        logo: "/images/logo.jpg"
    }

    const GAME_MAP: Record<string, React.FC<any>> = {
        "roulette": RouletteGame,
        "slots": SlotsGame,
        "trivia": TriviaGame,
        "memory": MemoryGame,
        "dice": DiceGame,
        "penalty": PenaltyGame,
        "scratch": ScratchGame,
        "chrono": ChronoGame,
    }

    useEffect(() => {
        if (isOpen && user) {
            setStep('welcome')
            setWonPrize(null)
            setSessionId(null)
            const game = selectedGameId
                ? games.find(g => g.id === selectedGameId)
                : games[0]
            setActiveGame(game)
            document.body.style.overflow = 'hidden'

            supabase
                .from('game_sessions')
                .select('played_at')
                .eq('user_id', user.id)
                .eq('status', 'completed')
                .order('played_at', { ascending: false })
                .limit(1)
                .single()
                .then(({ data }) => {
                    setLastPlayedAt(data?.played_at || null)
                })
        } else {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen, games, selectedGameId, user])

    const handleStartPlaying = async () => {
        if (!activeGame || !user) return
        try {
            const { data, error } = await supabase
                .from('game_sessions')
                .insert({
                    user_id: user.id,
                    game_id: activeGame.id,
                    status: 'playing'
                })
                .select('id')
                .single()

            if (error) throw error
            setSessionId(data.id)
            setStep('playing')
        } catch (error) {
            console.error(error)
        }
    }

    const handleGameFinish = async (result: any) => {
        if (!activeGame || !user || !sessionId) return

        const isWin = result?.won === true || result?.result === 'won' || result?.status === 'won'

        if (isWin) {
            const rewardData = result.reward || result.prize

            try {
                await supabase
                    .from('game_sessions')
                    .update({
                        status: 'completed',
                        result: 'won',
                        played_at: new Date().toISOString(),
                        prize_id: rewardData.id
                    })
                    .eq('id', sessionId)

                const expiresAt = new Date()
                expiresAt.setDate(expiresAt.getDate() + 30)

                const { data: userReward, error: rewardError } = await supabase
                    .from('user_rewards')
                    .insert({
                        user_id: user.id,
                        reward_id: rewardData.id,
                        code: rewardData.code,
                        expires_at: expiresAt.toISOString(),
                        redeemed: false
                    })
                    .select()
                    .single()

                if (rewardError) throw rewardError

                setWonPrize({
                    id: userReward.id,
                    code: rewardData.code || 'PROMO2024',
                    prizeName: rewardData.title || rewardData.name,
                    expiresAt: expiresAt.toISOString(),
                    instructions: rewardData.description || rewardData.instructions || 'Presenta este código en caja.',
                    image_url: rewardData.image_url,
                    game_session_id: sessionId
                })

                setStep('celebration')

            } catch (err) {
                console.error(err)
                setWonPrize({
                    prizeName: rewardData?.title || "Premio",
                    code: rewardData?.code || 'REDEEM-NOW'
                })
                setStep('celebration')
            }
        } else {
            try {
                await supabase
                    .from('game_sessions')
                    .update({
                        status: 'completed',
                        result: 'lost',
                        played_at: new Date().toISOString()
                    })
                    .eq('id', sessionId)
            } catch (err) {
                console.error(err)
            }
            setStep('lost')
        }
    }

    const CurrentGameComponent = useMemo(() => {
        if (!activeGame) return null
        return GAME_MAP[activeGame.slug] || GAME_MAP["roulette"]
    }, [activeGame])

    const modalContent = (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[99999] flex items-center justify-center p-0 sm:p-4 overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        className="relative w-full h-full sm:h-auto sm:max-h-[95vh] max-w-[440px] overflow-hidden shadow-[0_0_150px_rgba(0,0,0,1)] sm:rounded-[3.5rem] flex flex-col bg-white"
                    >
                        <PlayerShell
                            businessName={BRAND.name}
                            primaryColor={BRAND.primary}
                            secondaryColor={BRAND.secondary}
                            themeMode="light"
                            onClose={onClose}
                        >
                            <AnimatePresence mode="wait">
                                {loading || !activeGame ? (
                                    <div className="flex-1 flex items-center justify-center min-h-[400px]">
                                        <div className="w-12 h-12 border-4 border-[#006847] border-t-transparent rounded-full animate-spin" />
                                    </div>
                                ) : (
                                    <motion.div
                                        key={step}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        className="flex-1 flex flex-col h-full w-full overflow-hidden relative min-h-0"
                                    >
                                        {step === 'welcome' && (
                                            <WelcomeScreen
                                                businessName={BRAND.name}
                                                primaryColor={BRAND.primary}
                                                secondaryColor={BRAND.secondary}
                                                activeGame={activeGame}
                                                onPlay={handleStartPlaying}
                                                canPlay={activeGame.is_active}
                                                prizesCount={10}
                                                isSupabaseConnected={true}
                                                lastPlayedAt={lastPlayedAt}
                                                logoUrl={BRAND.logo}
                                            />
                                        )}

                                        {step === 'playing' && CurrentGameComponent && sessionId && (
                                            <div className="flex-1 flex flex-col overflow-hidden h-full">
                                                <CurrentGameComponent
                                                    key={sessionId}
                                                    gameId={activeGame.id}
                                                    userId={user?.id || ''}
                                                    sessionId={sessionId}
                                                    onFinish={handleGameFinish}
                                                    primaryColor={BRAND.primary}
                                                    secondaryColor={BRAND.secondary}
                                                    difficulty={activeGame.difficulty || 'media'}
                                                />
                                            </div>
                                        )}

                                        {step === 'celebration' && wonPrize && (
                                            <ResultWonScreen
                                                playerName={user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Jugador'}
                                                prizeName={wonPrize.prizeName}
                                                primaryColor={BRAND.primary}
                                                secondaryColor={BRAND.secondary}
                                                onContinue={() => setStep('won')}
                                            />
                                        )}

                                        {step === 'won' && wonPrize && (
                                            <PrizeScreen
                                                redemption={wonPrize}
                                                primaryColor={BRAND.primary}
                                                secondaryColor={BRAND.secondary}
                                                playerName={user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Jugador'}
                                                playerEmail={user?.email || ''}
                                                businessName={BRAND.name}
                                                businessSlug={BRAND.slug}
                                                onClose={() => setStep('confirmation')}
                                            />
                                        )}

                                        {step === 'lost' && (
                                            <ResultLostScreen
                                                onClose={onClose}
                                                primaryColor={BRAND.primary}
                                                secondaryColor={BRAND.secondary}
                                            />
                                        )}

                                        {step === 'confirmation' && (
                                            <ConfirmationScreen
                                                businessName={BRAND.name}
                                                primaryColor={BRAND.primary}
                                                secondaryColor={BRAND.secondary}
                                                onRestart={onClose}
                                            />
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </PlayerShell>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );

    return createPortal(modalContent, document.body);
}