import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Users, Trophy, TicketCheck, Loader2, Megaphone, Gamepad2, ArrowLeft, BarChart3, RotateCw
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { useAdminData } from '../../../hooks/admin/useAdminData';
import { useAdminActivations } from '../../../hooks/admin/useAdminActivations';
import { useAdminStats } from '../../../hooks/admin/useAdminStats';
import { UsersTab } from './user/UsersTab';
import { RewardsTab } from './rewards/RewardsTab';
import { ClaimsTab } from './claims/ClaimsTab';
import { MarketingTab } from './marketing/MarketingTab';
import { JuegosTab } from './juegos/JuegosTab';
import { StatsTab } from './stats/StatsTab';

type Tab = 'users' | 'premios' | 'cobrar' | 'marketing' | 'juegos' | 'stats';

interface ModalContentProps {
    onClose: () => void;
    onReload: () => void;
    activeTab: Tab;
    setActiveTab: (tab: Tab) => void;
    tabHistory: Tab[];
    setTabHistory: React.Dispatch<React.SetStateAction<Tab[]>>;
}

const ModalContent = ({
    onClose,
    onReload,
    activeTab,
    setActiveTab,
    tabHistory,
    setTabHistory
}: ModalContentProps) => {
    const { user } = useAuth();
    const isDespachador = user?.role === 'despachador';

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingReward, setEditingReward] = useState<any>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const { users, claims: baseClaims, redeemReward, toggleUserAdmin, deleteUser, loading: dataLoading } = useAdminData();
    const { activations, saveActivation, deleteActivation, loading: actLoading } = useAdminActivations();
    const { gameSessions, claims: statsClaims, loading: statsLoading } = useAdminStats();

    const allTabs = [
        { id: 'users', label: 'Usuarios', icon: Users, roles: ['admin'] },
        { id: 'premios', label: 'Premios', icon: Trophy, roles: ['admin'] },
        { id: 'cobrar', label: 'Cobros', icon: TicketCheck, roles: ['admin', 'despachador'] },
        { id: 'stats', label: 'Métricas', icon: BarChart3, roles: ['admin'] },
        { id: 'marketing', label: 'Marketing', icon: Megaphone, roles: ['admin'] },
        { id: 'juegos', label: 'Juegos', icon: Gamepad2, roles: ['admin'] },
    ];

    const filteredTabs = allTabs.filter(tab => tab.roles.includes(user?.role || ''));

    useEffect(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = 0;
        }
    }, [activeTab]);

    const changeTab = (newTab: Tab) => {
        if (newTab !== activeTab) {
            setTabHistory(prev => [...prev, activeTab]);
            setActiveTab(newTab);
            setIsFormOpen(false);
            setEditingReward(null);
        }
    };

    const goBack = () => {
        if (isFormOpen) {
            setIsFormOpen(false);
            setEditingReward(null);
            return;
        }

        if (tabHistory.length > 0) {
            const newHistory = [...tabHistory];
            const lastTab = newHistory.pop();

            if (lastTab) {
                setTabHistory(newHistory);
                setActiveTab(lastTab);
            }
        }
    };

    const handleEditReward = (reward: any) => {
        setEditingReward(reward);
        setIsFormOpen(true);
    };

    const handleCreateReward = () => {
        setEditingReward(null);
        setIsFormOpen(true);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-[900px] h-[100dvh] sm:h-[88vh] bg-[#F3F4F6] sm:rounded-[3.5rem] shadow-2xl flex flex-col overflow-hidden border-none sm:border sm:border-[#E5E7EB]"
        >
            <div className="p-4 sm:p-10 pb-0 flex-shrink-0 bg-white sm:bg-transparent border-b border-[#E5E7EB] sm:border-none">
                <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6">
                    <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
                        <AnimatePresence>
                            {(tabHistory.length > 0 || isFormOpen) && !isDespachador && (
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.6 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.6 }}
                                    onClick={goBack}
                                    className="p-2.5 rounded-xl bg-white text-[#F97316] border border-[#E5E7EB] cursor-pointer hover:bg-orange-50 transition-all flex items-center justify-center shadow-sm flex-shrink-0"
                                >
                                    <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                                </motion.button>
                            )}
                        </AnimatePresence>

                        <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-12 h-12 sm:w-28 sm:h-28 flex-shrink-0 flex items-center justify-center rounded-xl overflow-hidden bg-transparent">
                                <motion.img
                                    whileHover={{ scale: 1.05, rotate: 2 }}
                                    transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                                    src="/images/logo.jpg"
                                    alt="Servicio"
                                    className="w-full h-full object-contain mix-blend-multiply cursor-pointer"
                                />
                            </div>

                            <div className="min-w-0">
                                <h2 className="text-lg sm:text-3xl font-black text-[#1A1A1A] uppercase tracking-tighter leading-none italic truncate">
                                    {isDespachador ? 'Despacho' : 'Control Maestro'}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0 z-10">
                        <motion.button
                            whileHover={{ rotate: 180 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            onClick={onReload}
                            className="p-2.5 rounded-full bg-[#F3F4F6] sm:bg-white text-[#1A1A1A] hover:bg-orange-50 hover:text-[#F97316] transition-colors border border-transparent sm:border-[#E5E7EB] outline-none shadow-none sm:shadow-sm flex items-center justify-center cursor-pointer"
                        >
                            <RotateCw className="w-4 h-4 sm:w-5 sm:h-5" />
                        </motion.button>

                        <button
                            onClick={onClose}
                            className="p-2.5 rounded-full bg-[#F3F4F6] sm:bg-white text-[#1A1A1A] hover:bg-[#F97316] hover:text-white transition-all cursor-pointer border border-transparent sm:border-[#E5E7EB] outline-none group flex-shrink-0 shadow-none sm:shadow-sm flex items-center justify-center"
                        >
                            <X className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-90 transition-transform" />
                        </button>
                    </div>
                </div>

                {!isDespachador && (
                    <div className="grid grid-cols-3 sm:flex gap-2 p-1.5 bg-[#E5E7EB] rounded-xl sm:rounded-full mb-4 relative border border-[#3F3F46]/5">
                        {filteredTabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => changeTab(tab.id as Tab)}
                                className={`relative flex items-center justify-center gap-1.5 sm:gap-3 py-3 sm:py-4 rounded-xl sm:rounded-full border-none font-black text-[9px] sm:text-[10px] uppercase tracking-widest transition-colors z-10 cursor-pointer focus:outline-none flex-1 ${activeTab === tab.id ? 'text-white' : 'text-[#6B7280] hover:text-[#1A1A1A]'}`}
                            >
                                <tab.icon className="w-3.5 h-3.5 sm:w-4 h-4 relative z-20" />
                                <span className="relative z-20">{tab.label}</span>

                                {activeTab === tab.id && (
                                    <motion.div
                                        layoutId="activeTabAdmin"
                                        className="absolute inset-0 bg-gradient-to-r from-[#F97316] to-[#C2410C] rounded-xl sm:rounded-full shadow-md z-10"
                                        transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-4 sm:px-10 pb-24 sm:pb-10 pt-4 custom-scrollbar">
                {(dataLoading || actLoading || statsLoading) ? (
                    <div className="h-full min-h-[250px] flex items-center justify-center">
                        <Loader2 className="w-9 h-9 animate-spin text-[#F97316]" />
                    </div>
                ) : (
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        {activeTab === 'users' && !isDespachador && (
                            <UsersTab
                                users={users}
                                toggleUserAdmin={toggleUserAdmin}
                                deleteUser={deleteUser}
                                onRefresh={onReload}
                            />
                        )}

                        {activeTab === 'premios' && !isDespachador && (
                            <RewardsTab
                                activations={activations}
                                saveActivation={saveActivation}
                                deleteActivation={deleteActivation}
                                isFormOpen={isFormOpen}
                                setIsFormOpen={setIsFormOpen}
                                editingReward={editingReward}
                                onEditReward={handleEditReward}
                                onCreateReward={handleCreateReward}
                            />
                        )}

                        {activeTab === 'cobrar' && (
                            <ClaimsTab claims={baseClaims} redeemReward={redeemReward} />
                        )}

                        {activeTab === 'stats' && !isDespachador && (
                            <StatsTab claims={statsClaims} gameSessions={gameSessions} />
                        )}

                        {activeTab === 'marketing' && !isDespachador && (
                            <MarketingTab users={users} claims={baseClaims} />
                        )}

                        {activeTab === 'juegos' && !isDespachador && (
                            <JuegosTab />
                        )}
                    </motion.div>
                )}
            </div>

            <div className="absolute sm:relative bottom-0 inset-x-0 bg-[#1A1A1A] p-4 sm:p-6 flex justify-center border-t border-[#3F3F46] flex-shrink-0 z-30 shadow-xl sm:shadow-none">
                <p className="text-[9px] font-black text-[#71717A] uppercase tracking-[0.4em] text-center">
                    {isDespachador ? 'Operaciones de Estación' : 'Terminal de Control'}
                </p>
            </div>
        </motion.div>
    );
};

export const AdminActivationsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const { user } = useAuth();
    const isDespachador = user?.role === 'despachador';

    const [refreshKey, setRefreshKey] = useState(0);
    const [activeTab, setActiveTab] = useState<Tab>(isDespachador ? 'cobrar' : 'premios');
    const [tabHistory, setTabHistory] = useState<Tab[]>([]);

    useEffect(() => {
        if (isOpen) {
            setActiveTab(isDespachador ? 'cobrar' : 'premios');
            setTabHistory([]);
        }
    }, [isOpen, isDespachador]);

    const handleReload = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[700] flex items-end sm:items-center justify-center p-0 sm:p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#0F0F0F]/90 backdrop-blur-md"
                    />

                    <AnimatePresence mode="wait">
                        <ModalContent
                            key={refreshKey}
                            onClose={onClose}
                            onReload={handleReload}
                            activeTab={activeTab}
                            setActiveTab={setActiveTab}
                            tabHistory={tabHistory}
                            setTabHistory={setTabHistory}
                        />
                    </AnimatePresence>
                </div>
            )}
        </AnimatePresence>
    );
};