import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Users, Trophy, TicketCheck, Loader2, Megaphone, Gamepad2, ArrowLeft, BarChart3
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

export const AdminActivationsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const { user } = useAuth();
    const isDespachador = user?.role === 'despachador';

    const [activeTab, setActiveTab] = useState<Tab>(isDespachador ? 'cobrar' : 'premios');
    const [tabHistory, setTabHistory] = useState<Tab[]>([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingReward, setEditingReward] = useState<any>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const { users, claims: baseClaims, redeemReward, toggleUserAdmin, loading: dataLoading } = useAdminData();
    const { activations, saveActivation, deleteActivation, loading: actLoading } = useAdminActivations();
    const { gameSessions, claims: statsClaims, loading: statsLoading } = useAdminStats();

    useEffect(() => {
        if (isOpen && isDespachador) {
            setActiveTab('cobrar');
        }
    }, [isOpen, isDespachador]);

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
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[700] flex items-center justify-center p-0 sm:p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#004d35]/90 backdrop-blur-md"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 50 }}
                        className="relative w-full max-w-[900px] h-full sm:h-[90vh] bg-white sm:rounded-[4rem] shadow-2xl flex flex-col overflow-hidden"
                    >
                        <div className="p-6 sm:p-10 pb-0 flex-shrink-0">
                            <div className="flex items-center justify-between mb-6 sm:mb-8">
                                <div className="flex items-center gap-4">
                                    <AnimatePresence>
                                        {(tabHistory.length > 0 || isFormOpen) && !isDespachador && (
                                            <motion.button
                                                initial={{ opacity: 0, scale: 0.5 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.5 }}
                                                onClick={goBack}
                                                className="p-3 rounded-2xl bg-gray-50 text-[#006847] border-none cursor-pointer hover:bg-gray-100 transition-all flex items-center justify-center"
                                            >
                                                <ArrowLeft className="w-5 h-5" />
                                            </motion.button>
                                        )}
                                    </AnimatePresence>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white flex-shrink-0">
                                            <img src="/images/logo.jpg" alt="Alcaraz" className="w-full h-full object-contain" />
                                        </div>
                                        <div>
                                            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 uppercase tracking-tighter leading-none">
                                                {isDespachador ? 'Módulo Despacho' : 'Control Maestro'}
                                            </h2>
                                            <p className="text-[10px] font-black text-[#006847] uppercase tracking-[0.3em] mt-2">Alcaraz Carga y Juega</p>
                                        </div>
                                    </div>
                                </div>
                                <motion.button
                                    whileHover={{ rotate: 90, scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={onClose}
                                    className="p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-gray-50 border-none cursor-pointer focus:outline-none"
                                >
                                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                                </motion.button>
                            </div>

                            {!isDespachador && (
                                <div className="grid grid-cols-3 sm:flex gap-2 p-1.5 bg-gray-100 rounded-3xl sm:rounded-[2.2rem] mb-6 relative">
                                    {filteredTabs.map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => changeTab(tab.id as Tab)}
                                            className={`relative flex items-center justify-center gap-2 sm:gap-3 py-3 sm:py-4 rounded-2xl sm:rounded-[1.8rem] border-none font-black text-[9px] sm:text-[10px] uppercase tracking-widest transition-colors z-10 cursor-pointer focus:outline-none flex-1 ${activeTab === tab.id ? 'text-white' : 'text-gray-400 hover:text-gray-500'}`}
                                        >
                                            <tab.icon className="w-3.5 h-3.5 sm:w-4 h-4 relative z-20" />
                                            <span className="relative z-20">{tab.label}</span>
                                            {activeTab === tab.id && (
                                                <motion.div
                                                    layoutId="activeTabAdmin"
                                                    className="absolute inset-0 bg-[#006847] rounded-xl sm:rounded-[1.6rem] shadow-lg z-10"
                                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-6 sm:px-10 pb-10 custom-scrollbar">
                            {(dataLoading || actLoading || statsLoading) ? (
                                <div className="h-full flex items-center justify-center">
                                    <Loader2 className="w-10 h-10 animate-spin text-[#006847]" />
                                </div>
                            ) : (
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {activeTab === 'users' && !isDespachador && <UsersTab users={users} toggleUserAdmin={toggleUserAdmin} />}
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
                                    {activeTab === 'cobrar' && <ClaimsTab claims={baseClaims} redeemReward={redeemReward} />}
                                    {activeTab === 'stats' && !isDespachador && <StatsTab claims={statsClaims} gameSessions={gameSessions} />}
                                    {activeTab === 'marketing' && !isDespachador && <MarketingTab users={users} claims={baseClaims} />}
                                    {activeTab === 'juegos' && !isDespachador && <JuegosTab />}
                                </motion.div>
                            )}
                        </div>

                        <div className="bg-gray-50 p-6 flex justify-center border-t border-gray-100 flex-shrink-0">
                            <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.5em]">
                                {isDespachador ? 'Operaciones de Estación' : 'Consola de Alcaraz'}
                            </p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};