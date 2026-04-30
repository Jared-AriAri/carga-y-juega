import { motion } from "framer-motion";
import { Gamepad2, MapPin, Gift } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export const Hero = () => {
    const navigate = useNavigate();
    const location = useLocation();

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
        <section
            id="hero"
            className="relative min-h-screen flex items-center bg-[#0F0F0F] overflow-hidden pt-20 md:pt-0"
        >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asphalt.png')] opacity-30 pointer-events-none z-0" />
            <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white via-white/80 to-transparent opacity-95 z-0" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(249,115,22,0.15),transparent_50%)] z-0" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col justify-center"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] border border-[#3F3F46] mb-8 w-fit"
                    >
                        <div className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                        <span className="text-white text-[10px] font-black uppercase tracking-[0.2em]">
                            Servicio Mundial • Gasolinera con Premios
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-5xl lg:text-8xl font-black text-white leading-[0.9] mb-6 uppercase italic"
                    >
                        CARGA, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#C2410C] drop-shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                            JUEGA
                        </span> <br />
                        Y GANA
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="text-lg text-[#71717A] mb-10 max-w-md leading-relaxed font-medium"
                    >
                        Escanea el QR en Servicio Mundial, participa en juegos interactivos y desbloquea premios para tu próxima carga.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <button
                            onClick={() => handleScrollTo('juegos')}
                            className="group relative flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] text-white rounded-full font-black text-sm uppercase tracking-widest transition-all hover:scale-105 shadow-lg shadow-orange-900/40 border-none cursor-pointer focus:outline-none overflow-hidden"
                        >
                            <Gamepad2 className="w-5 h-5" />
                            <span>JUEGOS EXISTENTES</span>
                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                        </button>

                        <button
                            onClick={() => handleScrollTo('mapa')}
                            className="flex items-center justify-center gap-3 px-10 py-5 bg-[#1A1A1A] hover:bg-[#111827] text-white border border-[#3F3F46] rounded-full font-black text-sm uppercase tracking-widest transition-all hover:scale-105 cursor-pointer focus:outline-none"
                        >
                            <MapPin className="w-5 h-5 text-[#F97316]" />
                            <span>VER UBICACIÓN</span>
                        </button>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="relative flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 1 }}
                >
                    <div className="relative">
                        <div className="absolute -inset-4 bg-[#F97316]/20 blur-2xl rounded-full" />

                        <img
                            src="/images/hero.png"
                            className="relative z-10 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 border-[#3F3F46] w-full max-w-lg object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                            alt="Servicio Mundial Experience"
                        />

                        <div className="absolute top-0 right-0 w-20 h-20 border-t-4 border-r-4 border-[#F97316] rounded-tr-[2.5rem] z-20" />
                        <div className="absolute bottom-0 left-0 w-20 h-20 border-b-4 border-l-4 border-[#F97316] rounded-bl-[2.5rem] z-20" />

                        <motion.div
                            animate={{ y: [0, -12, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] px-5 py-4 rounded-[2rem] shadow-2xl flex items-center gap-4 border border-[#F97316]/50 z-30 min-w-[280px]"
                        >
                            <div className="w-14 h-14 bg-[#F97316] rounded-2xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(249,115,22,0.45)] shrink-0">
                                <Gift className="w-7 h-7" />
                            </div>

                            <div className="flex flex-col">
                                <p className="text-[10px] font-black text-[#F97316] uppercase tracking-[0.3em] leading-none mb-1">
                                    Último premio
                                </p>
                                <p className="text-2xl font-black text-white leading-none uppercase italic">
                                    Bono gasolina
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};