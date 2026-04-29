import { motion } from "framer-motion";
import { Gamepad2, MapPin, Gift } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { GlossButton } from "../ui/GlossButton";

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
        <section id="hero" className="relative min-h-screen flex items-center bg-[#006847] overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 rounded-full blur-3xl translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-red-600/10 rounded-full blur-3xl -translate-x-1/2" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 z-10 pt-20">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6"
                    >
                        <span className="text-white text-xs font-black uppercase tracking-widest">
                            Somos tu gasolinera de confianza
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-6xl lg:text-8xl font-black text-white leading-[0.85] mb-6 uppercase"
                    >
                        CARGA, <br />
                        <span className="text-[#EE3D43] drop-shadow-[0_0_15px_rgba(238,61,67,0.4)]">JUEGA</span> <br />
                        Y GANA
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="text-xl text-white/80 mb-10 max-w-md leading-relaxed font-medium"
                    >
                        En Estación Alcaraz, cargar combustible tiene premio. Escanea el código QR y participa por increíbles beneficios en cada visita.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-wrap gap-4"
                    >
                        <GlossButton variant="primary" onClick={() => handleScrollTo('juegos')}>
                            <Gamepad2 className="w-6 h-6" /> JUGAR AHORA
                        </GlossButton>
                        <GlossButton variant="secondary" onClick={() => handleScrollTo('mapa')}>
                            <MapPin className="w-6 h-6" /> VER UBICACIÓN
                        </GlossButton>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="relative hidden lg:flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 1 }}
                >
                    <div className="relative z-10">
                        <img
                            src="/public/images/hero.png"
                            className="rounded-[3rem] shadow-[0_0_50px_rgba(0,0,0,0.3)] border-8 border-white/10 rotate-3 w-full max-w-lg"
                            alt="Gasolinera Alcaraz Experience"
                        />

                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-100"
                        >
                            <div className="w-12 h-12 bg-[#EE3D43] rounded-xl flex items-center justify-center text-white shadow-lg shadow-red-500/20">
                                <Gift className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase leading-none">Último Ganador</p>
                                <p className="text-lg font-black text-gray-900 leading-none">Carga Gratis</p>
                            </div>
                        </motion.div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent rounded-full blur-3xl opacity-30" />
                </motion.div>
            </div>
        </section>
    );
};