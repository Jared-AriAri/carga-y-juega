import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../../../lib/supabase';
import {
    Gamepad2, Play, Shield,
    Loader2, CheckCircle2, Eye,
    SignalHigh, SignalMedium, SignalLow,
    Activity, ArrowLeft, Monitor,
    LayoutDashboard, Sparkles
} from 'lucide-react';

export const JuegosTab = () => {
    const [games, setGames] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [globalDiff, setGlobalDiff] = useState('media');
    const [isUpdating, setIsUpdating] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | 'idle'; msg: string }>({ type: 'idle', msg: '' });
    const [activePreview, setActivePreview] = useState<{ game: any, mode: 'demo' | 'user' } | null>(null);

    const fetchGames = async () => {
        setLoading(true);
        const { data, error } = await supabase.from('games_catalog').select('*').order('name');
        if (!error && data) {
            setGames(data);
            const activeGame = data.find(g => g.is_active);
            if (activeGame && activeGame.difficulty) setGlobalDiff(activeGame.difficulty);
        }
        setLoading(false);
    };

    useEffect(() => { fetchGames(); }, []);

    const updateGlobalDifficulty = async (newDiff: string) => {
        setIsUpdating(true);
        const { error } = await supabase
            .from('games_catalog')
            .update({ difficulty: newDiff })
            .filter('id', 'neq', '00000000-0000-0000-0000-000000000000');

        if (!error) {
            setGlobalDiff(newDiff);
            setGames(games.map(g => ({ ...g, difficulty: newDiff })));
            setStatus({ type: 'success', msg: `DIFICULTAD: ${newDiff.toUpperCase()}` });
            setTimeout(() => setStatus({ type: 'idle', msg: '' }), 2500);
        }
        setIsUpdating(false);
    };

    const handleSelectGame = async (game: any) => {
        if (game.is_active || isUpdating) return;

        setIsUpdating(true);
        const { error: resetError } = await supabase
            .from('games_catalog')
            .update({ is_active: false })
            .neq('id', '00000000-0000-0000-0000-000000000000');

        if (!resetError) {
            const { error: setActiveError } = await supabase
                .from('games_catalog')
                .update({ is_active: true })
                .eq('id', game.id);

            if (!setActiveError) {
                setGames(games.map(g => ({ ...g, is_active: g.id === game.id })));
                setStatus({ type: 'success', msg: `${game.name.toUpperCase()} ACTIVADO` });
                setTimeout(() => setStatus({ type: 'idle', msg: '' }), 2000);
            }
        }
        setIsUpdating(false);
    };

    const diffMap: any = {
        facil: { color: 'text-emerald-500', icon: SignalLow, label: 'Fácil' },
        media: { color: 'text-amber-500', icon: SignalMedium, label: 'Normal' },
        dificil: { color: 'text-red-500', icon: SignalHigh, label: 'Difícil' }
    };

    if (loading) return (
        <div className="h-96 flex flex-col items-center justify-center gap-6">
            <Loader2 className="w-12 h-12 animate-spin text-[#006847]" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.6em]">Iniciando Red Neuronal...</p>
        </div>
    );

    return (
        <div className="space-y-8">
            <AnimatePresence>
                {activePreview && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[800] bg-gray-950 flex flex-col">
                        <div className="p-8 flex items-center justify-between bg-gray-900/50 backdrop-blur-xl border-b border-white/5">
                            <div className="flex items-center gap-6">
                                <button onClick={() => setActivePreview(null)} className="p-4 rounded-2xl bg-white/5 text-white border-none cursor-pointer">
                                    <ArrowLeft size={20} />
                                </button>
                                <div>
                                    <h3 className="text-white font-black uppercase text-2xl tracking-tighter leading-none">{activePreview.mode === 'demo' ? 'Entorno Debug' : 'Vista de Usuario'}</h3>
                                    <p className="text-[10px] font-black text-[#006847] uppercase tracking-widest mt-2">{activePreview.game.name}</p>
                                </div>
                            </div>
                            <div className="px-6 py-3 bg-black/40 rounded-2xl border border-white/5 text-gray-500 flex items-center gap-3">
                                <Monitor size={18} />
                                <span className="text-[11px] font-black uppercase tracking-widest">Live Mode</span>
                            </div>
                        </div>
                        <div className="flex-1 flex items-center justify-center bg-[radial-gradient(circle_at_center,_#1f2937,_#030712)] p-10">
                            <div className="w-full max-w-[400px] bg-white rounded-[4rem] overflow-hidden shadow-2xl">
                                <div className="h-64 relative">
                                    <img src={activePreview.game.image_url} className="w-full h-full object-cover" alt="" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                                    <div className="absolute bottom-8 left-8 text-white font-black text-3xl uppercase tracking-tighter leading-none">{activePreview.game.name}</div>
                                </div>
                                <div className="p-10">
                                    <p className="text-gray-500 font-bold mb-8 italic">"{activePreview.game.description}"</p>
                                    <button className="w-full py-6 bg-[#006847] text-white rounded-3xl font-black text-xs uppercase tracking-widest border-none cursor-pointer">Cargar Juego</button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="bg-gray-950 rounded-[2.5rem] p-6 text-white shadow-2xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12"><Activity size={120} /></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-5">
                        <div className="p-3 bg-[#006847] rounded-2xl shadow-lg"><LayoutDashboard size={20} /></div>
                        <h3 className="text-lg font-black uppercase tracking-tighter">Algoritmo Global</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {['facil', 'media', 'dificil'].map((level) => (
                            <button key={level} disabled={isUpdating} onClick={() => updateGlobalDifficulty(level)} className={`relative p-5 rounded-[1.8rem] border-none cursor-pointer transition-all flex flex-col items-center gap-2 ${globalDiff === level ? 'bg-white text-gray-900 shadow-xl' : 'bg-white/5 text-white/30 hover:bg-white/10'}`}>
                                <div className={`${globalDiff === level ? diffMap[level].color : 'text-current'}`}>{React.createElement(diffMap[level].icon, { size: 22 })}</div>
                                <span className="font-black text-[9px] uppercase tracking-[0.2em]">{diffMap[level].label}</span>
                                {globalDiff === level && <motion.div layoutId="glow" className="absolute inset-0 bg-white/10 blur-2xl -z-10" />}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {status.type !== 'idle' && (
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex justify-center">
                        <div className="bg-emerald-500 text-white px-8 py-3 rounded-full flex items-center gap-3 shadow-lg">
                            <CheckCircle2 size={16} /><span className="text-[10px] font-black uppercase tracking-[0.3em]">{status.msg}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {games.map((game) => (
                    <motion.div
                        key={game.id}
                        onClick={() => handleSelectGame(game)}
                        initial={false}
                        animate={{
                            borderColor: game.is_active ? '#006847' : '#f3f4f6',
                            scale: game.is_active ? 1.02 : 1
                        }}
                        className={`bg-white rounded-[3.5rem] border-2 p-8 flex flex-col gap-6 transition-all cursor-pointer relative group overflow-hidden`}
                    >
                        {game.is_active && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-6 right-6 text-[#006847]">
                                <CheckCircle2 size={28} strokeWidth={3} />
                            </motion.div>
                        )}

                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 rounded-[2.2rem] overflow-hidden flex-shrink-0 relative shadow-xl border-4 border-gray-50 bg-gray-50">
                                <motion.img
                                    whileHover={{ scale: 1.15 }}
                                    transition={{ duration: 0.6 }}
                                    src={game.image_url}
                                    className="w-full h-full object-cover"
                                    alt={game.name}
                                />
                            </div>

                            <div className="flex-1 min-w-0">
                                <h4 className="font-black text-xl uppercase text-gray-900 tracking-tighter truncate leading-none mb-2">{game.name}</h4>
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">{game.category}</p>
                            </div>
                        </div>

                        <div className="flex gap-4" onClick={(e) => e.stopPropagation()}>
                            <button
                                onClick={() => setActivePreview({ game, mode: 'demo' })}
                                className="flex-1 py-5 bg-gray-950 text-white rounded-2xl font-black text-[10px] uppercase border-none cursor-pointer hover:bg-[#006847] transition-all flex items-center justify-center gap-3 shadow-lg"
                            >
                                <Play size={14} fill="currentColor" />Demo
                            </button>
                            <button
                                onClick={() => setActivePreview({ game, mode: 'user' })}
                                className="flex-1 py-5 bg-gray-50 text-gray-900 rounded-2xl font-black text-[10px] uppercase border-none cursor-pointer hover:bg-gray-100 transition-all flex items-center justify-center gap-3"
                            >
                                <Eye size={14} />Vista
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};