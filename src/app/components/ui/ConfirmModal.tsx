import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface ConfirmModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
    isLoading?: boolean;
    variant?: 'danger' | 'warning' | 'primary';
}

export const ConfirmModal = ({
    isOpen,
    title,
    message,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    onConfirm,
    onCancel,
    isLoading = false,
    variant = 'danger'
}: ConfirmModalProps) => {

    const colors = {
        danger: 'bg-red-500 shadow-red-900/20',
        warning: 'bg-amber-500 shadow-amber-900/20',
        primary: 'bg-[#006847] shadow-green-900/20'
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[800] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onCancel}
                        className="absolute inset-0 bg-[#002d1f]/60 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-[400px] bg-white rounded-[3rem] p-8 shadow-2xl overflow-hidden"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className={`p-4 rounded-3xl mb-6 ${variant === 'danger' ? 'bg-red-50 text-red-500' : 'bg-amber-50 text-amber-500'}`}>
                                <AlertTriangle size={40} />
                            </div>

                            <h3 className="text-xl font-black uppercase text-gray-900 leading-tight mb-2">
                                {title}
                            </h3>
                            <p className="text-sm font-bold text-gray-400 mb-8 px-4">
                                {message}
                            </p>

                            <div className="flex flex-col w-full gap-3">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={onConfirm}
                                    disabled={isLoading}
                                    className={`w-full py-5 rounded-[1.5rem] text-white font-black text-[12px] uppercase border-none cursor-pointer shadow-lg transition-all flex items-center justify-center gap-2 ${colors[variant]} ${isLoading ? 'opacity-50 grayscale' : ''}`}
                                >
                                    {isLoading ? 'Procesando...' : (
                                        <>
                                            <Trash2 size={16} />
                                            {confirmText}
                                        </>
                                    )}
                                </motion.button>

                                <button
                                    onClick={onCancel}
                                    disabled={isLoading}
                                    className="w-full py-5 rounded-[1.5rem] bg-gray-50 text-gray-400 font-black text-[12px] uppercase border-none cursor-pointer hover:bg-gray-100 transition-colors"
                                >
                                    {cancelText}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};