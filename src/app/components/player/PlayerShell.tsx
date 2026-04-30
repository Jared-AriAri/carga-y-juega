import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, FileText, X, Zap, Sparkles } from 'lucide-react'
import TermsPage from '../legal/TermsPage'
import PrivacyPage from '../legal/PrivacyPage'
import RulesPage from '../legal/RulesPage'

interface PlayerShellProps {
    children: React.ReactNode
    businessSlug?: string
    businessName?: string
    primaryColor?: string | null
    secondaryColor?: string | null
    themeMode?: 'light' | 'dark' | null
    onClose?: () => void
    isDemo?: boolean
}

type ModalType = 'terminos' | 'privacidad' | 'reglas' | null

const APP_PRIMARY = '#F97316'
const APP_SECONDARY = '#C2410C'
const APP_NAME = 'Alcaraz'

const modalTitles: Record<NonNullable<ModalType>, string> = {
    terminos: 'Términos y Condiciones',
    privacidad: 'Aviso de Privacidad',
    reglas: 'Reglas de la Dinámica'
}

const modalComponents: Record<NonNullable<ModalType>, React.FC<any>> = {
    terminos: TermsPage,
    privacidad: PrivacyPage,
    reglas: RulesPage
}

const PlayerShell: React.FC<PlayerShellProps> = ({
    children,
    businessName,
    primaryColor = null,
    secondaryColor = null,
    themeMode = 'light',
    onClose,
    isDemo = false
}) => {
    const [activeModal, setActiveModal] = useState<ModalType>(null)

    const effectiveName = businessName || APP_NAME
    const effectivePrimary = primaryColor?.trim() ? primaryColor : APP_PRIMARY
    const effectiveSecondary = secondaryColor?.trim() ? secondaryColor : APP_SECONDARY
    const isDark = themeMode === 'dark'
    const ActiveComponent = activeModal ? modalComponents[activeModal] : null

    return (
        <div
            className={`relative flex h-[100dvh] w-full flex-col overflow-hidden shadow-2xl sm:h-[85vh] sm:max-h-[850px] sm:rounded-[3rem] ${isDark ? 'bg-[#050505] text-white' : 'bg-[#F8FAFC] text-[#111827]'
                }`}
        >
            <div
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    background: isDark
                        ? `radial-gradient(circle at top left, ${effectivePrimary}26, transparent 34%), radial-gradient(circle at bottom right, ${effectiveSecondary}24, transparent 32%), #050505`
                        : `radial-gradient(circle at top left, ${effectivePrimary}22, transparent 34%), radial-gradient(circle at bottom right, ${effectiveSecondary}18, transparent 32%), #F8FAFC`
                }}
            />

            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-2 bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C]" />

            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-[90px]"
                    style={{ backgroundColor: `${effectivePrimary}35` }}
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.08 }}
                    className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full blur-[100px]"
                    style={{ backgroundColor: `${effectiveSecondary}30` }}
                />
            </div>

            <AnimatePresence>
                {isDemo && (
                    <motion.div
                        initial={{ y: -60, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -60, opacity: 0 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="relative z-[1000] flex w-full flex-shrink-0 items-center justify-center gap-2 border-b border-white/10 px-4 py-3 shadow-[0_18px_40px_rgba(249,115,22,0.24)]"
                        style={{
                            background: `linear-gradient(90deg, ${effectivePrimary}, #EA580C, ${effectiveSecondary})`
                        }}
                    >
                        <Zap size={12} className="fill-white text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
                        <span className="text-center text-[9px] font-black uppercase tracking-[0.28em] text-white">
                            Entorno de Pruebas • Modo Demo Activo
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>

            {onClose && (
                <div className={`pointer-events-auto absolute z-[999] transition-all duration-300 ${isDemo ? 'right-5 top-16 sm:right-6' : 'right-5 top-6 sm:right-6'}`}>
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ rotate: 90, scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        transition={{ duration: 0.12, ease: 'easeOut' }}
                        onClick={(e) => {
                            e.stopPropagation()
                            onClose()
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/90 text-[#111827] shadow-[0_14px_35px_rgba(17,24,39,0.10)] backdrop-blur-xl transition-colors duration-150 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
                    >
                        <X className="h-5 w-5" strokeWidth={2.5} />
                    </motion.button>
                </div>
            )}

            <AnimatePresence>
                {activeModal && ActiveComponent && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="absolute inset-0 z-[2000] flex items-end justify-center bg-[#050505]/80 backdrop-blur-2xl sm:items-center"
                    >
                        <div className="pointer-events-none absolute inset-0 overflow-hidden">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.55, ease: 'easeOut' }}
                                className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full blur-[95px]"
                                style={{ backgroundColor: `${effectivePrimary}35` }}
                            />
                            <motion.div
                                initial={{ opacity: 0, scale: 0.75 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.06 }}
                                className="absolute -bottom-28 right-[-5rem] h-72 w-72 rounded-full blur-[100px]"
                                style={{ backgroundColor: `${effectiveSecondary}30` }}
                            />
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 70, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 70, scale: 0.96 }}
                            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                            className="relative flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-[2.7rem] border border-white/20 bg-[#F8FAFC] shadow-[0_45px_140px_rgba(0,0,0,0.65)] sm:max-w-[92%] sm:rounded-[2.7rem]"
                        >
                            <div
                                className="absolute inset-x-0 top-0 h-2"
                                style={{
                                    background: `linear-gradient(90deg, ${effectivePrimary}, #EA580C, ${effectiveSecondary})`
                                }}
                            />

                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.12),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(194,65,12,0.10),transparent_28%)]" />

                            <div className="relative z-10 flex shrink-0 items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white/60 px-6 py-5 backdrop-blur-xl">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-[0_16px_35px_rgba(249,115,22,0.18)]"
                                        style={{
                                            background: `linear-gradient(135deg, ${effectivePrimary}, ${effectiveSecondary})`
                                        }}
                                    >
                                        <FileText className="h-5 w-5 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]" />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="mb-1 text-[9px] font-black uppercase tracking-[0.28em]" style={{ color: effectivePrimary }}>
                                            Información legal
                                        </p>
                                        <h3 className="truncate text-sm font-black uppercase italic tracking-tight text-[#111827] sm:text-base">
                                            {modalTitles[activeModal]}
                                        </h3>
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ rotate: 90, scale: 1.08 }}
                                    whileTap={{ scale: 0.92 }}
                                    transition={{ duration: 0.12, ease: 'easeOut' }}
                                    onClick={() => setActiveModal(null)}
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] shadow-[0_12px_28px_rgba(17,24,39,0.08)] transition-colors duration-150 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
                                >
                                    <X size={17} />
                                </motion.button>
                            </div>

                            <div className="relative z-10 min-h-0 flex-1 overflow-hidden p-4 sm:p-5">
                                <div className="h-full overflow-y-auto rounded-[2rem] border border-[#E5E7EB] bg-white px-4 py-4 shadow-[0_18px_45px_rgba(17,24,39,0.05)] overscroll-contain custom-scrollbar sm:px-5 sm:py-5">
                                    <ActiveComponent isModal={true} />
                                </div>
                            </div>

                            <div className="relative z-10 shrink-0 border-t border-[#E5E7EB] bg-white/65 px-6 py-5 backdrop-blur-xl">
                                <motion.button
                                    whileHover={{ scale: 1.015 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setActiveModal(null)}
                                    className="group relative flex w-full items-center justify-center overflow-hidden rounded-full border-none px-8 py-4 text-[10px] font-black uppercase tracking-[0.24em] text-white shadow-[0_22px_55px_rgba(249,115,22,0.28)] transition-all"
                                    style={{
                                        background: `linear-gradient(90deg, ${effectivePrimary}, #EA580C, ${effectiveSecondary})`
                                    }}
                                >
                                    <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />
                                    <span className="relative z-10">Entendido</span>
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="relative z-10 flex min-h-0 w-full flex-1 flex-col overflow-x-hidden overflow-y-auto custom-scrollbar">
                {children}
            </main>

            <footer className={`relative z-20 flex-shrink-0 px-4 pb-5 pt-2 ${isDark ? 'bg-[#050505]' : 'bg-[#F8FAFC]'}`}>
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                    className={`relative overflow-hidden rounded-[2.2rem] border p-3 shadow-[0_18px_45px_rgba(17,24,39,0.06)] backdrop-blur-xl sm:p-4 ${isDark ? 'border-white/10 bg-white/[0.06]' : 'border-[#E5E7EB] bg-white/70'
                        }`}
                >
                    <div
                        className="pointer-events-none absolute inset-0 opacity-80"
                        style={{
                            background: `radial-gradient(circle at top left, ${effectivePrimary}18, transparent 34%), radial-gradient(circle at bottom right, ${effectiveSecondary}14, transparent 30%)`
                        }}
                    />

                    <div className="relative flex items-center gap-4">
                        <motion.div
                            whileHover={{ scale: 1.04, rotate: 1 }}
                            transition={{ type: 'spring', stiffness: 220, damping: 15 }}
                            className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[1.35rem]"
                        >
                            <div
                                className="absolute inset-0 rounded-[1.35rem] blur-xl"
                                style={{ backgroundColor: `${effectivePrimary}28` }}
                            />
                            <div className="relative h-14 w-14 overflow-hidden rounded-[1.35rem] border border-white/40 bg-white shadow-[0_16px_35px_rgba(17,24,39,0.08)]">
                                <img src="/images/logo.jpg" alt={effectiveName} className="h-full w-full object-contain p-1" />
                            </div>
                        </motion.div>

                        <div className="min-w-0 flex-1">
                            <div className="mb-1.5 flex items-center gap-1.5">
                                <ShieldCheck size={12} style={{ color: effectivePrimary }} className="shrink-0 drop-shadow-[0_0_8px_rgba(249,115,22,0.28)]" />
                                <div className={`truncate text-[9px] font-bold sm:text-[10px] ${isDark ? 'text-white/55' : 'text-[#6B7280]'}`}>
                                    <button
                                        onClick={() => setActiveModal('terminos')}
                                        className="border-none bg-transparent p-0 font-black underline decoration-2 underline-offset-4 transition-colors hover:text-[#111827]"
                                        style={{ color: effectivePrimary, textDecorationColor: effectivePrimary }}
                                    >
                                        Términos
                                    </button>
                                    {' '}y{' '}
                                    <button
                                        onClick={() => setActiveModal('privacidad')}
                                        className="border-none bg-transparent p-0 font-black underline decoration-2 underline-offset-4 transition-colors hover:text-[#111827]"
                                        style={{ color: effectivePrimary, textDecorationColor: effectivePrimary }}
                                    >
                                        Privacidad
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <FileText size={12} style={{ color: effectiveSecondary }} className="shrink-0 drop-shadow-[0_0_8px_rgba(194,65,12,0.28)]" />
                                <div className={`truncate text-[9px] font-bold sm:text-[10px] ${isDark ? 'text-white/55' : 'text-[#6B7280]'}`}>
                                    <button
                                        onClick={() => setActiveModal('reglas')}
                                        className="border-none bg-transparent p-0 font-black underline decoration-2 underline-offset-4 transition-colors hover:text-[#111827]"
                                        style={{ color: effectiveSecondary, textDecorationColor: effectiveSecondary }}
                                    >
                                        Reglas de la dinámica
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="hidden shrink-0 items-center gap-2 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3 py-2 sm:flex">
                            <Sparkles className="h-3.5 w-3.5 text-[#F97316]" />
                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#EA580C]">
                                Seguro
                            </span>
                        </div>
                    </div>
                </motion.div>
            </footer>
        </div>
    )
}

export default PlayerShell