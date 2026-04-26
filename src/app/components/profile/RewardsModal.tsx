import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, Gift, Calendar, CheckCircle2, Clock, ChevronRight, Fuel } from 'lucide-react';
import { useRewards } from '../../../hooks/user/useRewards';

interface RewardsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const RewardsModal: React.FC<RewardsModalProps> = ({ isOpen, onClose }) => {
    const { rewards, loading } = useRewards();

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#004d35]/70 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        className="relative w-full max-w-[600px] bg-white rounded-[4rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                    >
                        <motion.button
                            whileHover={{ rotate: 90, scale: 1.1 }} whileTap={{ scale: 0.9 }}
                            onClick={onClose}
                            className="absolute top-10 right-10 p-2 rounded-full hover:bg-gray-100 transition-colors z-20 border-none bg-transparent cursor-pointer"
                        >
                            <X className="w-6 h-6 text-gray-400" />
                        </motion.button>

                        <div className="p-10 sm:p-14 pb-6 flex-shrink-0">
                            <div className="text-center">
                                <div className="inline-flex p-4 rounded-[2rem] bg-[#EE3D43]/10 mb-4">
                                    <Trophy className="w-8 h-8 text-[#EE3D43]" />
                                </div>
                                <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase leading-none">Mis Premios</h2>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mt-3">Historial de activaciones ganadas</p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto px-10 sm:px-14 pb-14 custom-scrollbar">
                            {loading ? (
                                <div className="flex flex-col items-center justify-center py-20 gap-4">
                                    <Loader2 className="w-10 h-10 text-[#006847] animate-spin" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Consultando catálogo...</span>
                                </div>
                            ) : rewards.length > 0 ? (
                                <div className="grid gap-4">
                                    {rewards.map((item, index) => (
                                        <RewardCard key={item.id} item={item} index={index} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-100">
                                    <Gift className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                                    <p className="text-sm font-bold text-gray-400 uppercase tracking-tight">Aún no tienes premios ganados</p>
                                    <p className="text-[9px] text-gray-300 uppercase mt-1">¡Sigue participando en nuestras estaciones!</p>
                                </div>
                            )}
                        </div>

                        <div className="bg-gray-50/80 py-6 text-center border-t border-gray-100 flex-shrink-0">
                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.4em]">Presenta tu código en estación para canjear</p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

const RewardCard = ({ item, index }: { item: any, index: number }) => {
    const catalog = item.rewards_catalog;
    const date = new Date(item.created_at).toLocaleDateString('es-MX', { day: '2-digit', month: 'short' });

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative flex items-center gap-5 p-5 bg-white border-2 border-gray-50 rounded-[2.5rem] hover:border-[#006847]/20 hover:shadow-xl transition-all"
        >
            <div className="relative w-20 h-20 rounded-[1.8rem] overflow-hidden flex-shrink-0 bg-gray-100">
                {catalog.image_url ? (
                    <img src={catalog.image_url} className="w-full h-full object-cover" alt="" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#006847]/5">
                        <Fuel className="w-8 h-8 text-[#006847]/20" />
                    </div>
                )}
            </div>

            <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-[9px] font-black text-[#EE3D43] uppercase tracking-tighter bg-red-50 px-2 py-0.5 rounded-md">ID: {item.id.slice(0, 5)}</span>
                    <div className="flex items-center gap-1 text-[9px] font-bold text-gray-400 uppercase">
                        <Calendar className="w-3 h-3" />
                        {date}
                    </div>
                </div>
                <h4 className="text-sm font-black text-gray-900 uppercase leading-tight">{catalog.title}</h4>
                <p className="text-[10px] text-gray-500 font-medium line-clamp-1 mt-1">{catalog.description}</p>
            </div>

            <div className="flex flex-col items-end gap-2">
                {item.redeemed ? (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        <span className="text-[9px] font-black uppercase">Canjeado</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-600 rounded-full">
                        <Clock className="w-3 h-3" />
                        <span className="text-[9px] font-black uppercase">Pendiente</span>
                    </div>
                )}
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#006847] transition-colors" />
            </div>
        </motion.div>
    );
};

const Loader2 = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4" /><path d="m16.2 7.8 2.9-2.9" /><path d="M18 12h4" /><path d="m16.2 16.2 2.9 2.9" /><path d="M12 18v4" /><path d="m4.9 19.1 2.9-2.9" /><path d="M2 12h4" /><path d="m4.9 4.9 2.9 2.9" /></svg>
);