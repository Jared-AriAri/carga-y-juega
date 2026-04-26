import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trophy, Gift, Calendar, CheckCircle2, Clock, ChevronRight, Fuel, Loader2, Zap, ArrowLeft, Copy, CheckCircle } from 'lucide-react'
import { useRewards } from '../../../hooks/user/useRewards'
import QRCode from 'react-qr-code'

interface RewardsModalProps {
    isOpen: boolean
    onClose: () => void
}

export const RewardsModal: React.FC<RewardsModalProps> = ({ isOpen, onClose }) => {
    const { rewards, loading } = useRewards()
    const [selectedReward, setSelectedReward] = useState<any>(null)
    const [copied, setCopied] = useState(false)

    const handleCopy = async (code: string) => {
        try {
            await navigator.clipboard.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch { }
    }

    const resetAndClose = () => {
        setSelectedReward(null)
        onClose()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[600] flex items-center justify-center p-0 sm:p-6 lg:p-8">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={resetAndClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        className="relative w-full h-full max-w-full sm:h-[85vh] sm:max-w-[480px] bg-white sm:rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col"
                    >
                        <div className="absolute top-6 left-6 z-50">
                            <AnimatePresence>
                                {selectedReward && (
                                    <motion.button
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setSelectedReward(null)}
                                        className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-50 backdrop-blur-md border border-emerald-100 text-[#006847] cursor-pointer shadow-sm"
                                    >
                                        <ArrowLeft size={20} strokeWidth={3} />
                                    </motion.button>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="absolute top-6 right-6 z-50">
                            <motion.button
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={resetAndClose}
                                className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100/80 backdrop-blur-md border border-gray-200/50 text-gray-500 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </motion.button>
                        </div>

                        <AnimatePresence mode="wait">
                            {!selectedReward ? (
                                <motion.div
                                    key="list"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="flex flex-col h-full"
                                >
                                    <div className="px-8 pt-12 pb-6 text-center relative flex-shrink-0">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm"
                                        >
                                            <Trophy className="w-7 h-7 text-[#EE3D43]" />
                                        </motion.div>
                                        <h2 className="text-4xl font-black italic uppercase tracking-tighter text-gray-900 leading-none">
                                            Mis <span className="text-[#006847]">Premios</span>
                                        </h2>
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mt-3">
                                            Historial de activaciones ganadas
                                        </p>
                                    </div>

                                    <div className="flex-1 overflow-y-auto px-6 pb-24 custom-scrollbar">
                                        {loading ? (
                                            <div className="flex flex-col items-center justify-center py-20 gap-4">
                                                <Loader2 className="w-10 h-10 text-[#006847] animate-spin" />
                                                <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 text-center">
                                                    Consultando historial...
                                                </span>
                                            </div>
                                        ) : rewards.length > 0 ? (
                                            <div className="space-y-4">
                                                {rewards.map((item, index) => (
                                                    <RewardCard
                                                        key={item.id}
                                                        item={item}
                                                        index={index}
                                                        onClick={() => setSelectedReward(item)}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="py-20 flex flex-col items-center text-center px-10">
                                                <Zap className="w-12 h-12 text-gray-200 mb-4" />
                                                <p className="font-black italic uppercase tracking-tighter text-gray-400 text-xl">Sin premios aún</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white/90 to-transparent pointer-events-none flex justify-center">
                                        <div className="bg-white/50 backdrop-blur-sm border border-gray-100 px-4 py-2 rounded-full shadow-sm">
                                            <p className="text-[8px] font-black text-gray-400 uppercase tracking-[0.4em]">
                                                Selecciona para ver detalles
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="detail"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="flex flex-col h-full overflow-y-auto custom-scrollbar px-6 py-12"
                                >
                                    <div className="flex flex-col items-center text-center mt-6">
                                        <div className="p-4 bg-white border-2 border-dashed border-gray-200 rounded-[2.5rem] shadow-2xl mb-8">
                                            <div className="p-4 bg-white rounded-3xl border border-gray-50">
                                                <QRCode
                                                    value={selectedReward.code || "PENDING"}
                                                    size={180}
                                                    level="H"
                                                />
                                            </div>
                                        </div>

                                        <div className="w-full space-y-6">
                                            <div>
                                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Recompensa</span>
                                                <h3 className="text-3xl font-black italic uppercase tracking-tighter text-gray-900 leading-tight mt-1">
                                                    {selectedReward.rewards_catalog.title}
                                                </h3>
                                            </div>

                                            <div
                                                onClick={() => handleCopy(selectedReward.code)}
                                                className="w-full py-5 rounded-3xl bg-gray-50 border-2 border-gray-100 flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-all"
                                            >
                                                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-400 mb-1">Código para canjear</span>
                                                <div className="flex items-center gap-3">
                                                    <span className="text-2xl font-mono font-black tracking-widest text-gray-900">
                                                        {selectedReward.code || '------'}
                                                    </span>
                                                    {copied ? <CheckCircle size={18} className="text-[#006847]" /> : <Copy size={18} className="text-gray-300" />}
                                                </div>
                                            </div>

                                            <div className="p-6 rounded-[2rem] bg-gray-50 border border-gray-100 text-left">
                                                <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">Descripción</p>
                                                <p className="text-xs font-bold text-gray-600 leading-relaxed italic">
                                                    {selectedReward.rewards_catalog.description || 'Sin descripción disponible para este premio.'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-12 mb-6 text-center">
                                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.5em]">Validación Pemex Oficial</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}

const RewardCard = ({ item, index, onClick }: { item: any, index: number, onClick: () => void }) => {
    const catalog = item.rewards_catalog
    const date = new Date(item.created_at).toLocaleDateString('es-MX', { day: '2-digit', month: 'short' })

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={onClick}
            className="group relative bg-white rounded-[2rem] border border-gray-100 p-4 flex items-center gap-4 cursor-pointer hover:border-[#006847]/30 transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
        >
            <div className="relative w-16 h-16 shrink-0 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shadow-inner">
                {catalog.image_url ? (
                    <img src={catalog.image_url} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" alt="" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-200">
                        <Fuel className="w-6 h-6" />
                    </div>
                )}
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                    <span className="font-mono text-[9px] font-black text-[#EE3D43] bg-red-50 px-2 py-0.5 rounded uppercase">
                        Código: {item.code || '---'}
                    </span>
                    <div className="flex items-center gap-1 text-[8px] font-black text-gray-400 uppercase tracking-tighter">
                        <Calendar size={10} />
                        {date}
                    </div>
                </div>

                <h3 className="font-black italic uppercase tracking-tighter text-gray-900 text-lg leading-none truncate mb-2">
                    {catalog.title}
                </h3>

                <div className="flex items-center">
                    {item.redeemed ? (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100">
                            <CheckCircle2 size={10} className="text-emerald-500" />
                            <span className="text-[8px] font-black uppercase tracking-widest text-emerald-600">Canjeado</span>
                        </div>
                    ) : (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-100">
                            <Clock size={10} className="text-amber-500" />
                            <span className="text-[8px] font-black uppercase tracking-widest text-amber-600">Pendiente</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:text-gray-900 group-hover:bg-gray-100 transition-all">
                <ChevronRight size={18} />
            </div>
        </motion.div>
    )
}