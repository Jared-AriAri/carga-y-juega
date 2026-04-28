import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, FileText, X, Zap } from 'lucide-react'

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

const modalTitles = {
    terminos: 'Términos y Condiciones',
    privacidad: 'Aviso de Privacidad',
    reglas: 'Reglas de la Dinámica'
}

const modalContent = {
    terminos: 'Al participar en esta dinámica, aceptas los términos y condiciones establecidos. Los premios están sujetos a disponibilidad y no son canjeables por dinero en efectivo ni transferibles.',
    privacidad: 'Tus datos personales están protegidos y serán utilizados únicamente para los fines de esta dinámica y la entrega de premios.',
    reglas: '1. Solo se permite una participación por usuario.\n2. Si resultas ganador, debes mostrar el código al personal autorizado.\n3. Los códigos de premio tienen una vigencia limitada y no son acumulables.'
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

    return (
        <div className="flex flex-col w-full h-full sm:h-[85vh] sm:max-h-[850px] relative bg-white overflow-hidden sm:rounded-[3rem] shadow-2xl">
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
                {activeModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-[2000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-[85%] rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-2xl flex flex-col bg-white"
                        >
                            <div className="flex items-center justify-between p-5 border-b border-gray-50">
                                <h3 className="font-black italic uppercase tracking-tight text-xs text-gray-900">
                                    {modalTitles[activeModal]}
                                </h3>
                                <button
                                    onClick={() => setActiveModal(null)}
                                    className="p-2 rounded-full bg-gray-50 transition-all cursor-pointer border-none flex items-center justify-center text-gray-400"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                            <div className="p-6 overflow-y-auto max-h-[40vh]">
                                <p className="text-[11px] leading-relaxed whitespace-pre-line font-bold text-gray-500">
                                    {modalContent[activeModal]}
                                </p>
                            </div>
                            <div className="p-5">
                                <button
                                    onClick={() => setActiveModal(null)}
                                    className="w-full py-3.5 rounded-2xl font-black uppercase tracking-widest text-[10px] border-none cursor-pointer text-white"
                                    style={{ background: effectivePrimary }}
                                >
                                    Entendido
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="flex-1 w-full relative z-10 flex flex-col min-h-0 overflow-y-auto overflow-x-hidden custom-scrollbar">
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
                                    <button onClick={() => setActiveModal('terminos')} className="underline cursor-pointer bg-transparent border-none p-0 hover:text-gray-900 transition-colors" style={{ color: effectivePrimary }}>Términos</button>
                                    {' '}y{' '}
                                    <button onClick={() => setActiveModal('privacidad')} className="underline cursor-pointer bg-transparent border-none p-0 hover:text-gray-900 transition-colors" style={{ color: effectivePrimary }}>Privacidad</button>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <FileText size={10} style={{ color: effectiveSecondary }} className="shrink-0" />
                                <div className="text-[9px] sm:text-[10px] font-bold text-gray-400 truncate">
                                    <button onClick={() => setActiveModal('reglas')} className="underline cursor-pointer bg-transparent border-none p-0 hover:text-gray-900 transition-colors" style={{ color: effectiveSecondary }}>Reglas de la dinámica</button>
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