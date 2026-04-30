import React, { useState, useEffect, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Loader2 } from 'lucide-react'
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

    const startLockRef = useRef(false)
    const finishLockRef = useRef(false)

    const [step, setStep] = useState<PlayerStep>('welcome')
    const [activeGame, setActiveGame] = useState<any>(null)
    const [wonPrize, setWonPrize] = useState<any>(null)
    const [sessionId, setSessionId] = useState<string | null>(null)
    const [lastPlayedAt, setLastPlayedAt] = useState<string | null>(null)
    const [catalogRewards, setCatalogRewards] = useState<any[]>([])

    const BRAND = {
        name: "Servicio Mundial",
        slug: "servicio-mundial",
        primary: "#F97316",
        secondary: "#C2410C",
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
            startLockRef.current = false
            finishLockRef.current = false

            let gameToSet = null

            if (overrideGame) {
                gameToSet = overrideGame
            } else if (selectedGameId) {
                gameToSet = games.find(g => g.id === selectedGameId)
            } else {
                gameToSet = games.find(g => g.is_active) || games[0]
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

        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen, games, selectedGameId, user, isDemo, overrideGame])

    const handleStartPlaying = async () => {
        if (!activeGame || startLockRef.current) return

        startLockRef.current = true

        if (isDemo) {
            setSessionId(`demo_${Date.now()}`)
            setStep('playing')
            return
        }

        if (!user) {
            startLockRef.current = false
            return
        }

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
            startLockRef.current = false
        }
    }

    const handleGameFinish = async (result: any) => {
        if (!activeGame || !sessionId || finishLockRef.current) return

        finishLockRef.current = true

        const isWin = result?.won === true || result?.result === 'won' || result?.status === 'won'

        if (isWin) {
            const rewardData = result.reward || result.prize || {
                title: "Premio Especial",
                instructions: "Muestra esta pantalla para reclamar.",
                image_url: ""
            }

            let finalRewardCode = isDemo ? 'DEMO-ONLY' : ''
            let finalExpiresAt = isDemo
                ? new Date(Date.now() + 86400000).toISOString()
                : new Date(Date.now() + 2592000000).toISOString()

            let finalUserRewardId = isDemo ? 'demo_prize' : rewardData.id || 'prize_id'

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

                    const { data: insertedReward, error: rewardInsertError } = await supabase
                        .from('user_rewards')
                        .insert({
                            user_id: user?.id,
                            reward_id: rewardData.id,
                            expires_at: finalExpiresAt,
                            redeemed: false
                        })
                        .select('id, code, expires_at')
                        .single()

                    if (rewardInsertError) throw rewardInsertError

                    finalUserRewardId = insertedReward?.id || finalUserRewardId
                    finalRewardCode = insertedReward?.code || ''
                    finalExpiresAt = insertedReward?.expires_at || finalExpiresAt
                } catch (err) {
                    console.error("Error saving reward:", err)
                    finishLockRef.current = false
                    return
                }
            }

            setWonPrize({
                id: finalUserRewardId,
                code: finalRewardCode,
                prizeName: rewardData.title || rewardData.name || "Premio",
                expiresAt: finalExpiresAt,
                instructions: rewardData.instructions || rewardData.description || 'Presenta este código en caja.',
                image_url: rewardData.image_url,
                game_session_id: sessionId
            })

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
                <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden p-0 text-black sm:p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="absolute inset-0 bg-[#050505]/95 backdrop-blur-2xl"
                        onClick={onClose}
                    />

                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, ease: 'easeOut' }}
                            className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#F97316]/25 blur-[90px] sm:h-96 sm:w-96"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.08 }}
                            className="absolute -bottom-40 -left-12 h-80 w-80 rounded-full bg-[#EA580C]/20 blur-[110px] sm:h-[30rem] sm:w-[30rem]"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.75 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.85, ease: 'easeOut', delay: 0.12 }}
                            className="absolute -bottom-24 right-[-4rem] h-72 w-72 rounded-full bg-[#C2410C]/20 blur-[110px] sm:h-[24rem] sm:w-[24rem]"
                        />

                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.10),transparent_35%),linear-gradient(135deg,rgba(249,115,22,0.08),transparent_35%,rgba(255,255,255,0.04))]" />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 44 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 44 }}
                        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                        className="relative flex h-[100dvh] w-full flex-col overflow-hidden border border-white/20 bg-[#F8FAFC] shadow-[0_45px_140px_rgba(0,0,0,0.65)] sm:h-[88vh] sm:max-h-[850px] sm:max-w-[470px] sm:rounded-[3rem]"
                    >
                        <div className="absolute inset-x-0 top-0 z-20 h-2 bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C]" />

                        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(194,65,12,0.10),transparent_30%)]" />

                        <div className="relative z-10 flex h-full min-h-0 flex-col overflow-hidden">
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
                                        <motion.div
                                            key="loading"
                                            initial={{ opacity: 0, scale: 0.96, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.96, y: -10 }}
                                            transition={{ duration: 0.28, ease: 'easeOut' }}
                                            className="flex min-h-[420px] flex-1 flex-col items-center justify-center gap-6 px-8 text-center"
                                        >
                                            <div className="relative flex h-24 w-24 items-center justify-center">
                                                <div className="absolute inset-0 rounded-[2.2rem] bg-[#F97316]/20 blur-2xl" />
                                                <div className="relative flex h-24 w-24 items-center justify-center rounded-[2.2rem] border border-[#FED7AA] bg-gradient-to-br from-white via-[#FFF7ED] to-[#FFEDD5] shadow-[0_25px_70px_rgba(249,115,22,0.22)]">
                                                    <Loader2 className="h-11 w-11 animate-spin text-[#F97316] drop-shadow-[0_0_12px_rgba(249,115,22,0.35)]" />
                                                </div>
                                            </div>

                                            <div>
                                                <p className="mb-3 text-[10px] font-black uppercase tracking-[0.34em] text-[#F97316]">
                                                    Preparando experiencia
                                                </p>

                                                <p className="text-[11px] font-black uppercase leading-relaxed tracking-[0.18em] text-[#9CA3AF]">
                                                    Cargando juego y premios disponibles
                                                </p>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key={step}
                                            initial={{ opacity: 0, scale: 0.98, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.98, y: -10 }}
                                            transition={{ duration: 0.28, ease: 'easeOut' }}
                                            className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-transparent"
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
                                                <motion.div
                                                    key="playing"
                                                    initial={{ opacity: 0, y: 12 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -12 }}
                                                    transition={{ duration: 0.24, ease: 'easeOut' }}
                                                    className="flex min-h-0 flex-1 flex-col"
                                                >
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
                                                </motion.div>
                                            )}

                                            {step === 'celebration' && wonPrize && (
                                                <motion.div
                                                    key="celebration"
                                                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.96, y: -14 }}
                                                    transition={{ duration: 0.26, ease: 'easeOut' }}
                                                    className="flex min-h-0 flex-1 flex-col"
                                                >
                                                    <ResultWonScreen
                                                        playerName={user?.user_metadata?.full_name || 'Jugador Demo'}
                                                        prizeName={wonPrize.prizeName}
                                                        primaryColor={BRAND.primary}
                                                        secondaryColor={BRAND.secondary}
                                                        onContinue={() => setStep('won')}
                                                    />
                                                </motion.div>
                                            )}

                                            {step === 'won' && wonPrize && (
                                                <motion.div
                                                    key="won"
                                                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.96, y: -14 }}
                                                    transition={{ duration: 0.26, ease: 'easeOut' }}
                                                    className="flex min-h-0 flex-1 flex-col"
                                                >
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
                                                </motion.div>
                                            )}

                                            {step === 'lost' && (
                                                <motion.div
                                                    key="lost"
                                                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.96, y: -14 }}
                                                    transition={{ duration: 0.26, ease: 'easeOut' }}
                                                    className="flex min-h-0 flex-1 flex-col"
                                                >
                                                    <ResultLostScreen
                                                        onClose={onClose}
                                                        primaryColor={BRAND.primary}
                                                        secondaryColor={BRAND.secondary}
                                                    />
                                                </motion.div>
                                            )}

                                            {step === 'confirmation' && (
                                                <motion.div
                                                    key="confirmation"
                                                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.96, y: -14 }}
                                                    transition={{ duration: 0.26, ease: 'easeOut' }}
                                                    className="flex min-h-0 flex-1 flex-col"
                                                >
                                                    <ConfirmationScreen
                                                        businessName={BRAND.name}
                                                        primaryColor={BRAND.primary}
                                                        secondaryColor={BRAND.secondary}
                                                        onRestart={onClose}
                                                    />
                                                </motion.div>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </PlayerShell>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )

    return createPortal(modalContent, document.body)
}

export default PlayerExperienceModal