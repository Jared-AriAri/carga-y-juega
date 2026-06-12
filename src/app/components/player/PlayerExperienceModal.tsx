import React, { useEffect, useRef, useState, useMemo } from 'react'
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
    autoStart?: boolean
}

type PlayerStep = 'welcome' | 'playing' | 'celebration' | 'won' | 'lost' | 'confirmation'

export const PlayerExperienceModal: React.FC<PlayerExperienceModalProps> = ({
    isOpen,
    onClose,
    selectedGameId,
    isDemo = false,
    overrideGame = null,
    autoStart = false
}) => {
    const { user } = useAuth()
    const { games, loading: gamesLoading } = useGames()

    const startLockRef = useRef(false)
    const finishLockRef = useRef(false)

    const [step, setStep] = useState<PlayerStep>('welcome')
    const [activeGame, setActiveGame] = useState<any>(null)
    const [wonPrize, setWonPrize] = useState<any>(null)
    const [sessionId, setSessionId] = useState<string | null>(null)
    const [lastPlayedAt, setLastPlayedAt] = useState<string | null>(null)
    const [isValidating, setIsValidating] = useState(true)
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

    const handleStartPlaying = async (gameToUse?: any) => {
        const game = gameToUse || activeGame
        if (!game || startLockRef.current) return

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
                    game_id: game.id,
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

    useEffect(() => {
        if (!isOpen) {
            document.body.style.overflow = 'unset'
            return
        }

        const initExperience = async () => {
            setIsValidating(true)
            setStep('welcome')
            setWonPrize(null)
            setSessionId(null)
            setLastPlayedAt(null)
            startLockRef.current = false
            finishLockRef.current = false
            document.body.style.overflow = 'hidden'

            let gameToSet = null
            if (overrideGame) gameToSet = overrideGame
            else if (selectedGameId) gameToSet = games.find(g => g.id === selectedGameId)
            else gameToSet = games.find(g => g.is_active) || games[0]

            setActiveGame(gameToSet)

            const { data: rewards } = await supabase
                .from('rewards_catalog')
                .select('*')
                .eq('is_active', true)
            if (rewards) setCatalogRewards(rewards)

            let canAutoStart = false
            if (user && !isDemo) {
                const { data: session } = await supabase
                    .from('game_sessions')
                    .select('played_at')
                    .eq('user_id', user.id)
                    .eq('status', 'completed')
                    .order('played_at', { ascending: false })
                    .limit(1)
                    .maybeSingle()

                const playedAt = session?.played_at || null
                setLastPlayedAt(playedAt)

                if (playedAt) {
                    const lastDate = new Date(playedAt).toDateString()
                    const today = new Date().toDateString()
                    canAutoStart = lastDate !== today
                } else {
                    canAutoStart = true
                }
            } else if (isDemo) {
                canAutoStart = true
            }

            setIsValidating(false)

            if (autoStart && canAutoStart && gameToSet) {
                handleStartPlaying(gameToSet)
            }
        }

        if (!gamesLoading) initExperience()
    }, [isOpen, gamesLoading, games, selectedGameId, user, isDemo, overrideGame, autoStart])

    const handleGameFinish = async (result: any) => {
        if (!activeGame || !sessionId || finishLockRef.current) return
        finishLockRef.current = true

        const isWin = result?.won === true || result?.result === 'won' || result?.status === 'won'

        if (isWin) {
            const rewardData = result.reward || result.prize || { title: "Premio", instructions: "En caja" }
            let finalRewardCode = isDemo ? 'DEMO-ONLY' : ''
            let finalExpiresAt = new Date(Date.now() + 2592000000).toISOString()
            let finalUserRewardId = isDemo ? 'demo' : rewardData.id

            if (!isDemo) {
                try {
                    await supabase
                        .from('game_sessions')
                        .update({ status: 'completed', result: 'won', played_at: new Date().toISOString(), prize_id: rewardData.id })
                        .eq('id', sessionId)

                    const { data: ins } = await supabase
                        .from('user_rewards')
                        .insert({ user_id: user?.id, reward_id: rewardData.id, expires_at: finalExpiresAt, redeemed: false })
                        .select('id, code, expires_at')
                        .single()

                    if (ins) {
                        finalUserRewardId = ins.id
                        finalRewardCode = ins.code
                        finalExpiresAt = ins.expires_at
                    }
                } catch (err) { console.error(err) }
            }

            setWonPrize({ id: finalUserRewardId, code: finalRewardCode, prizeName: rewardData.title || rewardData.name, expiresAt: finalExpiresAt, instructions: rewardData.instructions, image_url: rewardData.image_url })
            setStep('celebration')
        } else {
            if (!isDemo) {
                await supabase.from('game_sessions').update({ status: 'completed', result: 'lost', played_at: new Date().toISOString() }).eq('id', sessionId)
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
                <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#050505]/95 backdrop-blur-2xl">
                    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden border border-white/20 bg-[#F8FAFC] shadow-2xl sm:h-[88vh] sm:max-h-[850px] sm:max-w-[470px] sm:rounded-[3rem]">
                        <div className="absolute inset-x-0 top-0 z-20 h-2" style={{ background: `linear-gradient(90deg, ${BRAND.primary}, ${BRAND.secondary})` }} />
                        <div className="relative z-10 flex h-full min-h-0 flex-col overflow-hidden">
                            <PlayerShell businessName={BRAND.name} primaryColor={BRAND.primary} secondaryColor={BRAND.secondary} themeMode="light" onClose={onClose} isDemo={isDemo}>
                                <AnimatePresence mode="wait">
                                    {isValidating || gamesLoading || !activeGame ? (
                                        <motion.div key="loading" className="flex min-h-[420px] flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
                                            <Loader2 className="h-11 w-11 animate-spin text-[#F97316]" />
                                            <p className="text-[10px] font-black uppercase tracking-[0.34em] text-[#F97316]">Validando acceso...</p>
                                        </motion.div>
                                    ) : (
                                        <motion.div key={step} className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-transparent">
                                            {step === 'welcome' && (
                                                <WelcomeScreen businessName={BRAND.name} primaryColor={BRAND.primary} secondaryColor={BRAND.secondary} activeGame={activeGame} onPlay={() => handleStartPlaying()} canPlay={true} prizesCount={catalogRewards.length} isSupabaseConnected={true} lastPlayedAt={isDemo ? null : lastPlayedAt} logoUrl={BRAND.logo} />
                                            )}
                                            {step === 'playing' && CurrentGameComponent && (
                                                <CurrentGameComponent key={sessionId} gameId={activeGame.id} userId={user?.id || 'demo'} sessionId={sessionId} onFinish={handleGameFinish} primaryColor={BRAND.primary} secondaryColor={BRAND.secondary} difficulty={activeGame.difficulty || 'media'} isDemo={isDemo} prizes={catalogRewards} />
                                            )}
                                            {step === 'celebration' && wonPrize && (
                                                <ResultWonScreen playerName={user?.user_metadata?.full_name || 'Jugador'} prizeName={wonPrize.prizeName} primaryColor={BRAND.primary} secondaryColor={BRAND.secondary} onContinue={() => setStep('won')} />
                                            )}
                                            {step === 'won' && wonPrize && (
                                                <PrizeScreen redemption={wonPrize} primaryColor={BRAND.primary} secondaryColor={BRAND.secondary} playerName={user?.user_metadata?.full_name || 'Jugador'} playerEmail={isDemo ? '' : (user?.email || '')} businessName={BRAND.name} businessSlug={BRAND.slug} onClose={() => setStep('confirmation')} />
                                            )}
                                            {step === 'lost' && (
                                                <ResultLostScreen onClose={onClose} primaryColor={BRAND.primary} secondaryColor={BRAND.secondary} />
                                            )}
                                            {step === 'confirmation' && (
                                                <ConfirmationScreen businessName={BRAND.name} primaryColor={BRAND.primary} secondaryColor={BRAND.secondary} onRestart={onClose} />
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </PlayerShell>
                        </div>
                    </div>
                </div>
            )}
        </AnimatePresence>
    )

    return createPortal(modalContent, document.body)
}

export default PlayerExperienceModal