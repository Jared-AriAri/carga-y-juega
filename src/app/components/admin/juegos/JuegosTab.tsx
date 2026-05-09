import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../../../../lib/supabase";
import {
    Play,
    Loader2,
    CheckCircle2,
    Eye,
    SignalHigh,
    SignalMedium,
    SignalLow,
    Activity,
    LayoutDashboard,
    QrCode,
    ExternalLink,
    Copy
} from "lucide-react";
import QRCode from "react-qr-code";

import { PlayerExperienceModal } from "../../player/PlayerExperienceModal";

export const JuegosTab = () => {
    const [games, setGames] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [globalDiff, setGlobalDiff] = useState("media");
    const [isUpdating, setIsUpdating] = useState(false);
    const [status, setStatus] = useState<{ type: "success" | "error" | "idle"; msg: string }>({ type: "idle", msg: "" });
    const [copied, setCopied] = useState(false);

    const [isExperienceOpen, setIsExperienceOpen] = useState(false);
    const [isDemoMode, setIsDemoMode] = useState(false);
    const [selectedGame, setSelectedGame] = useState<any>(null);

    const activeGame = useMemo(() => games.find((g) => g.is_active), [games]);

    const playUrl = useMemo(() => {
        const base = `${window.location.origin}/juegos`;
        return activeGame ? `${base}?gameId=${activeGame.id}` : base;
    }, [activeGame]);

    const fetchGames = async () => {
        setLoading(true);

        const { data, error } = await supabase
            .from("games_catalog")
            .select("*")
            .order("name");

        if (!error && data) {
            setGames(data);

            const active = data.find((g) => g.is_active);

            if (active && active.difficulty) {
                setGlobalDiff(active.difficulty);
            }
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchGames();
    }, []);

    const copyToClipboard = async () => {
        await navigator.clipboard.writeText(playUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const updateGlobalDifficulty = async (newDiff: string) => {
        setIsUpdating(true);

        const { error } = await supabase
            .from("games_catalog")
            .update({ difficulty: newDiff })
            .neq("id", "00000000-0000-0000-0000-000000000000");

        if (!error) {
            setGlobalDiff(newDiff);
            setGames(games.map((g) => ({ ...g, difficulty: newDiff })));
            setStatus({ type: "success", msg: `DIFICULTAD: ${newDiff.toUpperCase()}` });
            setTimeout(() => setStatus({ type: "idle", msg: "" }), 2500);
        }

        setIsUpdating(false);
    };

    const handleSelectGame = async (game: any) => {
        if (game.is_active || isUpdating) return;

        setIsUpdating(true);

        const { error: resetError } = await supabase
            .from("games_catalog")
            .update({ is_active: false })
            .neq("id", "00000000-0000-0000-0000-000000000000");

        if (!resetError) {
            const { error: setActiveError } = await supabase
                .from("games_catalog")
                .update({ is_active: true })
                .eq("id", game.id);

            if (!setActiveError) {
                setGames(games.map((g) => ({ ...g, is_active: g.id === game.id })));
                setStatus({ type: "success", msg: `${game.name.toUpperCase()} ACTIVADO` });
                setTimeout(() => setStatus({ type: "idle", msg: "" }), 2000);
            }
        }

        setIsUpdating(false);
    };

    const openPreview = (game: any, demo: boolean) => {
        setSelectedGame(game);
        setIsDemoMode(demo);
        setIsExperienceOpen(true);
    };

    const handlePlay = () => {
        if (!activeGame) return;
        window.location.href = `/juegos?gameId=${encodeURIComponent(activeGame.id)}`;
    };

    const diffMap: any = {
        facil: { color: "text-[#16A34A]", icon: SignalLow, label: "Fácil" },
        media: { color: "text-[#F97316]", icon: SignalMedium, label: "Normal" },
        dificil: { color: "text-[#DC2626]", icon: SignalHigh, label: "Difícil" }
    };

    if (loading) {
        return (
            <div className="h-96 flex flex-col items-center justify-center gap-6">
                <Loader2 className="w-12 h-12 animate-spin text-[#F97316]" />
                <p className="text-[10px] font-black text-[#6B7280] uppercase tracking-[0.6em]">
                    Sincronizando Motores...
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-[#1A1A1A] rounded-[2.5rem] p-6 text-white shadow-2xl border border-[#3F3F46] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12 text-[#F97316]">
                        <Activity size={120} />
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-5">
                            <div className="p-3 bg-[#F97316] rounded-2xl shadow-lg shadow-orange-900/20">
                                <LayoutDashboard size={20} />
                            </div>
                            <h3 className="text-lg font-black uppercase tracking-tighter italic">
                                Algoritmo Global
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {["facil", "media", "dificil"].map((level) => (
                                <button
                                    key={level}
                                    disabled={isUpdating}
                                    onClick={() => updateGlobalDifficulty(level)}
                                    className={`relative p-5 rounded-[1.8rem] border-none cursor-pointer transition-all flex flex-col items-center gap-2 ${globalDiff === level
                                            ? "bg-white text-[#1A1A1A] shadow-xl shadow-orange-500/10"
                                            : "bg-white/5 text-gray-500 hover:bg-white/10"
                                        }`}
                                >
                                    <div className={`${globalDiff === level ? diffMap[level].color : "text-current"}`}>
                                        {React.createElement(diffMap[level].icon, { size: 22 })}
                                    </div>

                                    <span className="font-black text-[9px] uppercase tracking-[0.2em]">
                                        {diffMap[level].label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] p-6 border-2 border-[#E5E7EB] flex flex-col items-center justify-center relative group">
                    <div className="flex items-center gap-3 mb-4 w-full">
                        <div className="p-2 bg-[#F3F4F6] rounded-xl">
                            <QrCode size={18} className="text-[#1A1A1A]" />
                        </div>

                        <span className="font-black text-[10px] uppercase tracking-widest text-[#1A1A1A]">
                            Acceso Móvil
                        </span>
                    </div>

                    <div className="relative bg-white p-3 rounded-3xl border-4 border-[#F3F4F6] shadow-inner mb-4 transition-transform group-hover:scale-105 duration-500">
                        <QRCode value={playUrl} size={110} level="H" />

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-white p-1 rounded-lg border border-gray-100 shadow-sm overflow-hidden w-8 h-8 flex items-center justify-center">
                                <img src="/images/logo.jpg" className="w-full h-full object-contain" alt="logo" />
                            </div>
                        </div>
                    </div>

                    <div className="flex w-full gap-2">
                        <button
                            onClick={copyToClipboard}
                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#F3F4F6] rounded-xl text-[9px] font-black uppercase tracking-tighter hover:bg-[#E5E7EB] transition-colors"
                        >
                            {copied ? <CheckCircle2 size={12} className="text-[#16A34A]" /> : <Copy size={12} />}
                            {copied ? "Copiado" : "Link"}
                        </button>

                        <button
                            onClick={handlePlay}
                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#1A1A1A] text-white rounded-xl text-[9px] font-black uppercase tracking-tighter hover:bg-[#F97316] transition-colors disabled:opacity-50"
                            disabled={!activeGame}
                        >
                            <ExternalLink size={12} />
                            Jugar
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {status.type !== "idle" && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex justify-center"
                    >
                        <div className="bg-[#16A34A] text-white px-8 py-3 rounded-full flex items-center gap-3 shadow-lg shadow-green-900/20">
                            <CheckCircle2 size={16} />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                                {status.msg}
                            </span>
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
                            borderColor: game.is_active ? "#F97316" : "#E5E7EB",
                            scale: game.is_active ? 1.02 : 1
                        }}
                        className="bg-white rounded-[3.5rem] border-2 p-8 flex flex-col gap-6 transition-all cursor-pointer relative group overflow-hidden shadow-sm hover:shadow-md"
                    >
                        {game.is_active && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute top-6 right-6 text-[#F97316]"
                            >
                                <CheckCircle2 size={28} strokeWidth={3} />
                            </motion.div>
                        )}

                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 rounded-[2.2rem] overflow-hidden flex-shrink-0 relative shadow-xl border-4 border-[#F3F4F6] bg-[#F3F4F6]">
                                <motion.img
                                    whileHover={{ scale: 1.15 }}
                                    transition={{ duration: 0.6 }}
                                    src={game.image_url}
                                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0"
                                    alt={game.name}
                                />
                            </div>

                            <div className="flex-1 min-w-0">
                                <h4 className="font-black text-xl uppercase text-[#1A1A1A] tracking-tighter truncate leading-none mb-2 italic">
                                    {game.name}
                                </h4>

                                <p className="text-[9px] font-black text-[#6B7280] uppercase tracking-[0.2em]">
                                    {game.category}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4" onClick={(e) => e.stopPropagation()}>
                            <button
                                onClick={() => openPreview(game, true)}
                                className="flex-1 py-5 bg-[#1A1A1A] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest border-none cursor-pointer hover:bg-[#F97316] transition-all flex items-center justify-center gap-3 shadow-lg shadow-black/10 active:scale-95"
                            >
                                <Play size={14} fill="currentColor" />
                                Modo Demo
                            </button>

                            <button
                                onClick={() => openPreview(game, false)}
                                className="flex-1 py-5 bg-[#F3F4F6] text-[#1A1A1A] rounded-2xl font-black text-[10px] uppercase tracking-widest border border-[#E5E7EB] cursor-pointer hover:bg-white hover:border-[#F97316] transition-all flex items-center justify-center gap-3 active:scale-95"
                            >
                                <Eye size={14} />
                                Vista Real
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <PlayerExperienceModal
                isOpen={isExperienceOpen}
                onClose={() => {
                    setIsExperienceOpen(false);
                    setIsDemoMode(false);
                    setSelectedGame(null);
                }}
                isDemo={isDemoMode}
                overrideGame={selectedGame}
            />
        </div>
    );
};