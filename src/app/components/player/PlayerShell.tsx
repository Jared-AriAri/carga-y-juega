import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, FileText, X, Zap } from 'lucide-react'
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

const APP_PRIMARY = '#006847'
const APP_SECONDARY = '#EE3D43'
const APP_NAME = 'Alcaraz'

const modalTitles: Record<NonNullable<ModalType>, string> = {
    terminos: 'Términos y Condiciones',
    privacidad: 'Aviso de Privacidad',
    reglas: 'Reglas de la Dinámica'
}

const modalComponents: Record<NonNullable<ModalType>, React.FC<any>> = {
    terminos: TermsPage,
    privacidad: PrivacyPage,
    reglas: RulesPage,
}

const PlayerShell: React.FC<PlayerShellProps> = ({
    children,
    businessName,
    primaryColor = null,
    secondaryColor = null,
    onClose,
    isDemo = false
}) => {
    const [activeModal, setActiveModal] = useState<ModalType>(null)

    const effectiveName = businessName || APP_NAME
    const effectivePrimary = primaryColor?.trim() ? primaryColor : APP_PRIMARY
    const effectiveSecondary = secondaryColor?.trim() ? secondaryColor : APP_SECONDARY

    const ActiveComponent = activeModal ? modalComponents[activeModal] : null

    return (
        <div className="flex flex-col w-full h-[100dvh] sm:h-[85vh] sm:max-h-[850px] relative bg-white overflow-hidden sm:rounded-[3rem] shadow-2xl">
            <AnimatePresence>
                {isDemo && (
                    <motion.div
                        initial={{ y: -50 }}
                        animate={{ y: 0 }}
                        className="relative z-[1000] w-full bg-[#EE3D43] py-2.5 flex flex-shrink-0 items-center justify-center gap-2 shadow-lg"
                    >
                        <Zap size={12} className="text-white animate-pulse fill-white" />
                        <span className="text-[9px] font-black uppercase text-white tracking-[0.3em]">
                            Entorno de Pruebas • Modo Demo Activo
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <div
                    className="absolute -top-[5%] -left-[10%] w-[40%] h-[25%] rounded-full opacity-5 blur-[60px]"
                    style={{ background: effectivePrimary }}
                />
            </div>

            {onClose && (
                <div className={`absolute z-[999] pointer-events-auto transition-all duration-300 ${isDemo ? 'top-14 right-6' : 'top-6 right-6'}`}>
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                            e.stopPropagation()
                            onClose()
                        }}
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-gray-200/50 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer shadow-sm"
                    >
                        <X className="w-5 h-5" strokeWidth={2.5} />
                    </motion.button>
                </div>
            )}

            <AnimatePresence>
                {activeModal && ActiveComponent && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-[2000] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 60 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 60 }}
                            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                            className="w-full sm:max-w-[90%] rounded-t-[2.5rem] sm:rounded-[2.5rem] bg-white overflow-hidden shadow-2xl flex flex-col"
                            style={{ maxHeight: '88vh' }}
                        >
                            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
                                <div className="flex items-center gap-2">
                                    <div className="w-1 h-5 rounded-full" style={{ backgroundColor: effectivePrimary }} />
                                    <h3 className="font-black italic uppercase tracking-tight text-sm text-gray-900">
                                        {modalTitles[activeModal]}
                                    </h3>
                                </div>
                                <button
                                    onClick={() => setActiveModal(null)}
                                    className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer border-none text-gray-500"
                                >
                                    <X size={15} />
                                </button>
                            </div>

                            <div className="overflow-y-auto flex-1 overscroll-contain">
                                <div className="px-2 py-2 text-sm">
                                    <ActiveComponent isModal={true} />
                                </div>
                            </div>

                            <div className="px-6 py-4 border-t border-gray-100 shrink-0">
                                <button
                                    onClick={() => setActiveModal(null)}
                                    className="w-full py-3.5 rounded-2xl font-black uppercase tracking-widest text-[10px] border-none cursor-pointer text-white transition-all active:scale-[0.98]"
                                    style={{ background: effectivePrimary }}
                                >
                                    Entendido
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="flex-1 min-h-0 w-full relative z-10 flex flex-col overflow-y-auto overflow-x-hidden custom-scrollbar">
                {children}
            </main>

            <footer className="relative z-20 px-4 pb-6 pt-2 bg-white flex-shrink-0">
                <div className="relative overflow-hidden rounded-[2.5rem] border border-gray-100 bg-gray-50/50 p-3 sm:p-4">
                    <div className="flex items-center gap-4">
                        <div className="shrink-0 rounded-[1.25rem] bg-white border border-gray-100 shadow-sm overflow-hidden w-12 h-12 sm:w-14 sm:h-14">
                            <img src="/images/logo.jpg" alt={effectiveName} className="w-full h-full object-contain p-1" />
                        </div>

                        <div className="flex flex-col gap-0.5 min-w-0">
                            <div className="flex items-center gap-1.5">
                                <ShieldCheck size={10} style={{ color: effectivePrimary }} className="shrink-0" />
                                <div className="text-[9px] sm:text-[10px] font-bold text-gray-400 truncate">
                                    <button
                                        onClick={() => setActiveModal('terminos')}
                                        className="underline cursor-pointer bg-transparent border-none p-0 hover:text-gray-900 transition-colors"
                                        style={{ color: effectivePrimary }}
                                    >
                                        Términos
                                    </button>
                                    {' '}y{' '}
                                    <button
                                        onClick={() => setActiveModal('privacidad')}
                                        className="underline cursor-pointer bg-transparent border-none p-0 hover:text-gray-900 transition-colors"
                                        style={{ color: effectivePrimary }}
                                    >
                                        Privacidad
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <FileText size={10} style={{ color: effectiveSecondary }} className="shrink-0" />
                                <div className="text-[9px] sm:text-[10px] font-bold text-gray-400 truncate">
                                    <button
                                        onClick={() => setActiveModal('reglas')}
                                        className="underline cursor-pointer bg-transparent border-none p-0 hover:text-gray-900 transition-colors"
                                        style={{ color: effectiveSecondary }}
                                    >
                                        Reglas de la dinámica
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default PlayerShell