import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2, MapPin, Gift, Edit2, Check, X, Loader2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../../../lib/supabase";

interface Announcement {
    id: string;
    title: string;
    subtitle: string;
}

export const Hero = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [announcement, setAnnouncement] = useState<Announcement | null>(null);
    const [userProfile, setUserProfile] = useState<{ role: string } | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [tempTitle, setTempTitle] = useState("");
    const [tempSubtitle, setTempSubtitle] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const isAdmin = userProfile?.role === 'admin';

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
                setUserProfile(profile);
            }
            const { data: activeAd } = await supabase.from('hero_announcements').select('id, title, subtitle').eq('is_active', true).order('created_at', { ascending: false }).limit(1).single();
            if (activeAd) {
                setAnnouncement(activeAd);
                setTempTitle(activeAd.title);
                setTempSubtitle(activeAd.subtitle);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateAnnouncement = async () => {
        if (!announcement || !tempTitle.trim()) return;
        setSaving(true);
        try {
            const { error } = await supabase.from('hero_announcements').update({ title: tempTitle, subtitle: tempSubtitle }).eq('id', announcement.id);
            if (!error) {
                setAnnouncement({ ...announcement, title: tempTitle, subtitle: tempSubtitle });
                setIsEditing(false);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    const handleScrollTo = (id: string) => {
        if (location.pathname !== '/') {
            navigate(`/#${id}`);
        } else {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <section id="hero" className="relative min-h-screen flex items-center bg-[#0F0F0F] overflow-hidden pt-20 md:pt-0">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asphalt.png')] opacity-30 pointer-events-none z-0" />
            <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white via-white/80 to-transparent opacity-95 z-0" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(249,115,22,0.15),transparent_50%)] z-0" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 z-10">
                <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="flex flex-col justify-center">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] border border-[#3F3F46] mb-8 w-fit">
                        <div className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                        <span className="text-white text-[10px] font-black uppercase tracking-[0.2em]">Servicio Mundial • Gasolinera con Premios</span>
                    </motion.div>

                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-5xl lg:text-8xl font-black text-white leading-[0.9] mb-6 uppercase italic">
                        CARGA, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#C2410C] drop-shadow-[0_0_20px_rgba(249,115,22,0.45)]">JUEGA</span> <br />
                        Y GANA
                    </motion.h1>

                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="text-lg text-[#71717A] mb-10 max-w-md leading-relaxed font-medium">
                        Escanea el QR en Servicio Mundial, participa en juegos interactivos y desbloquea premios para tu próxima carga.
                    </motion.p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={() => handleScrollTo('juegos')} className="group relative flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] text-white rounded-full font-black text-sm uppercase tracking-widest transition-all hover:scale-105 shadow-lg shadow-orange-900/40 border-none cursor-pointer focus:outline-none overflow-hidden">
                            <Gamepad2 className="w-5 h-5" />
                            <span>JUEGOS EXISTENTES</span>
                        </button>
                        <button onClick={() => handleScrollTo('mapa')} className="flex items-center justify-center gap-3 px-10 py-5 bg-[#1A1A1A] hover:bg-[#111827] text-white border border-[#3F3F46] rounded-full font-black text-sm uppercase tracking-widest transition-all hover:scale-105 cursor-pointer focus:outline-none">
                            <MapPin className="w-5 h-5 text-[#F97316]" />
                            <span>VER UBICACIÓN</span>
                        </button>
                    </div>
                </motion.div>

                <motion.div className="relative flex items-center justify-center" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 1 }}>
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-[#F97316]/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        {/* Contenedor de imagen con decoración interna para evitar cortes */}
                        <div className="relative p-2">
                            <img
                                src="/images/hero.png"
                                className="relative z-10 rounded-[2.5rem] shadow-2xl border-4 border-[#3F3F46] w-full max-w-lg object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                                alt="Servicio Mundial Experience"
                            />
                            {/* Decoraciones de esquina ajustadas */}
                            <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-[#F97316] rounded-tr-[3rem] z-20 pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-[#F97316] rounded-bl-[3rem] z-20 pointer-events-none" />
                        </div>

                        {/* ANUNCIO EDITABLE */}
                        <motion.div
                            animate={isEditing ? { y: 0, x: 0 } : { y: [0, -12, 0] }}
                            transition={isEditing ? { duration: 0.2 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -right-4 md:-right-10 z-40"
                        >
                            {!isEditing ? (
                                <button
                                    disabled={!isAdmin || loading}
                                    onClick={() => setIsEditing(true)}
                                    className={`bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] px-6 py-5 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-5 border border-[#F97316]/50 transition-all text-left min-w-[280px] group/btn ${isAdmin ? 'cursor-pointer hover:border-[#F97316] hover:scale-105' : 'cursor-default'}`}
                                >
                                    <div className="w-14 h-14 bg-gradient-to-tr from-[#F97316] to-[#FB923C] rounded-2xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(249,115,22,0.4)] shrink-0">
                                        {loading ? <Loader2 className="w-7 h-7 animate-spin" /> : <Gift className="w-7 h-7" />}
                                    </div>
                                    <div className="flex flex-col flex-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="text-[10px] font-black text-[#F97316] uppercase tracking-[0.3em] leading-none mb-1">
                                                {loading ? "..." : (announcement?.subtitle || "ANUNCIO")}
                                            </p>
                                            {isAdmin && !loading && <Edit2 className="w-3 h-3 text-white/20 group-hover/btn:text-[#F97316] transition-colors" />}
                                        </div>
                                        <p className="text-2xl font-black text-white leading-none uppercase italic tracking-tight">
                                            {loading ? "CARGANDO" : (announcement?.title || "BIENVENIDOS")}
                                        </p>
                                    </div>
                                </button>
                            ) : (
                                <div className="bg-[#1A1A1A] px-6 py-6 rounded-[2rem] shadow-2xl flex flex-col gap-4 border-2 border-[#F97316] min-w-[320px] backdrop-blur-xl">
                                    <div className="space-y-3">
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black text-[#F97316] uppercase tracking-[0.3em]">Subtítulo</p>
                                            <input type="text" value={tempSubtitle} onChange={(e) => setTempSubtitle(e.target.value)} className="w-full bg-black/50 border border-[#3F3F46] text-white px-3 py-2 rounded-lg outline-none focus:border-[#F97316] font-bold text-xs uppercase" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black text-[#F97316] uppercase tracking-[0.3em]">Título Principal</p>
                                            <input autoFocus type="text" value={tempTitle} onChange={(e) => setTempTitle(e.target.value)} className="w-full bg-black/50 border border-[#3F3F46] text-white px-3 py-2 rounded-lg outline-none focus:border-[#F97316] font-bold italic text-lg uppercase" />
                                        </div>
                                        <div className="flex gap-2 mt-2">
                                            <button onClick={handleUpdateAnnouncement} disabled={saving} className="flex-1 bg-[#F97316] text-white py-2.5 rounded-xl flex items-center justify-center gap-2 font-black text-[10px] uppercase disabled:opacity-50 transition-all active:scale-95 shadow-lg shadow-orange-900/20">
                                                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />} ACTUALIZAR
                                            </button>
                                            <button onClick={() => { setIsEditing(false); setTempTitle(announcement?.title || ""); setTempSubtitle(announcement?.subtitle || ""); }} disabled={saving} className="px-4 bg-[#3F3F46] text-white py-2.5 rounded-xl flex items-center justify-center font-black text-[10px] uppercase disabled:opacity-50">
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};