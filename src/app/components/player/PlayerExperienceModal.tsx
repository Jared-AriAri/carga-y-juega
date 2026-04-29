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
    isDemo?: boolean
    overrideGame?: any
}

type PlayerStep = 'welcome' | 'playing' | 'celebration' | 'won' | 'lost' | 'already_played' | 'confirmation'

export const PlayerExperienceModal: React.FC<PlayerExperienceModalProps> = ({
    isOpen,
    onClose,
    selectedGameId,
    isDemo = false,
    overrideGame = null
}) => {
    const { user } = useAuth()
    const { games, loading } = useGames()

    const [step, setStep] = useState<PlayerStep>('welcome')
    const [activeGame, setActiveGame] = useState<any>(null)
    const [wonPrize, setWonPrize] = useState<any>(null)
    const [sessionId, setSessionId] = useState<string | null>(null)
    const [lastPlayedAt, setLastPlayedAt] = useState<string | null>(null)
    const [catalogRewards, setCatalogRewards] = useState<any[]>([])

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
        if (isOpen) {
            setStep('welcome')
            setWonPrize(null)
            setSessionId(null)

            let gameToSet = null;
            if (overrideGame) {
                gameToSet = overrideGame;
            } else if (selectedGameId) {
                gameToSet = games.find(g => g.id === selectedGameId);
            } else {
                gameToSet = games.find(g => g.is_active) || games[0];
            }

            setActiveGame(gameToSet)
            document.body.style.overflow = 'hidden'

            supabase
                .from('rewards_catalog')
                .select('*')
                .eq('is_active', true)
                .then(({ data, error }) => {
                    if (data && !error) setCatalogRewards(data)
                })

            if (user && !isDemo) {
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
                setLastPlayedAt(null)
            }
        } else {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen, games, selectedGameId, user, isDemo, overrideGame])

    const handleStartPlaying = async () => {
        if (!activeGame) return

        if (isDemo) {
            setSessionId(`demo_${Date.now()}`)
            setStep('playing')
            return
        }

        if (!user) return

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
        if (!activeGame || !sessionId) return

        const isWin = result?.won === true || result?.result === 'won' || result?.status === 'won'

        if (isWin) {
            const rewardData = result.reward || result.prize || {
                title: "Premio Especial",
                code: "WIN-2024",
                instructions: "Muestra esta pantalla para reclamar.",
                image_url: ""
            }

            setWonPrize({
                id: isDemo ? 'demo_prize' : (rewardData.id || 'prize_id'),
                code: rewardData.code || (isDemo ? 'DEMO-ONLY' : 'PROMO2024'),
                prizeName: rewardData.title || rewardData.name || "Premio",
                expiresAt: isDemo ? new Date(Date.now() + 86400000).toISOString() : new Date(Date.now() + 2592000000).toISOString(),
                instructions: rewardData.instructions || rewardData.description || 'Presenta este código en caja.',
                image_url: rewardData.image_url,
                game_session_id: sessionId
            })

            if (!isDemo) {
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

                    await supabase
                        .from('user_rewards')
                        .insert({
                            user_id: user?.id,
                            reward_id: rewardData.id,
                            code: rewardData.code,
                            expires_at: new Date(Date.now() + 2592000000).toISOString(),
                            redeemed: false
                        })
                } catch (err) {
                    console.error("Error saving reward:", err)
                }
            }

            setStep('celebration')
        } else {
            if (!isDemo) {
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
                <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden text-black">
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
                        className="relative w-full max-w-[440px] h-[100dvh] sm:h-[85vh] sm:max-h-[850px] shadow-[0_0_150px_rgba(0,0,0,1)] flex flex-col"
                    >
                        <PlayerShell
                            businessName={BRAND.name}
                            primaryColor={BRAND.primary}
                            secondaryColor={BRAND.secondary}
                            themeMode="light"
                            onClose={onClose}
                            isDemo={isDemo}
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
                                        className="flex-1 flex flex-col min-h-0 w-full relative"
                                    >
                                        {step === 'welcome' && (
                                            <WelcomeScreen
                                                businessName={BRAND.name}
                                                primaryColor={BRAND.primary}
                                                secondaryColor={BRAND.secondary}
                                                activeGame={activeGame}
                                                onPlay={handleStartPlaying}
                                                canPlay={true}
                                                prizesCount={catalogRewards.length}
                                                isSupabaseConnected={true}
                                                lastPlayedAt={lastPlayedAt}
                                                logoUrl={BRAND.logo}
                                            />
                                        )}

                                        {step === 'playing' && CurrentGameComponent && (
                                            <div className="flex-1 flex flex-col min-h-0">
                                                <CurrentGameComponent
                                                    key={sessionId}
                                                    gameId={activeGame.id}
                                                    userId={user?.id || 'demo_user'}
                                                    sessionId={sessionId}
                                                    onFinish={handleGameFinish}
                                                    primaryColor={BRAND.primary}
                                                    secondaryColor={BRAND.secondary}
                                                    difficulty={activeGame.difficulty || 'media'}
                                                    isDemo={isDemo}
                                                    prizes={catalogRewards}
                                                />
                                            </div>
                                        )}

                                        {step === 'celebration' && wonPrize && (
                                            <ResultWonScreen
                                                playerName={user?.user_metadata?.full_name || 'Jugador Demo'}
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
                                                playerName={user?.user_metadata?.full_name || 'Jugador Demo'}
                                                playerEmail={isDemo ? '' : (user?.email || '')}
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
    )

    return createPortal(modalContent, document.body)
}

export default PlayerExperienceModal