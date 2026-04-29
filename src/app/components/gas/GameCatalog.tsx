import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2, Play, Trophy, MapPin } from "lucide-react";
import { useAuth } from '../../../context/AuthContext';
import { AuthModal } from '../../auth/AuthModal';
import { PlayerExperienceModal } from '../player/PlayerExperienceModal';

const GAME_IMAGES = {
    roulette: '/juegos/ruleta.png',
    scratch: '/juegos/raspa.png',
    slots: '/juegos/slots.png',
    dice: '/juegos/dados.png',
    trivia: '/juegos/trivia.png',
    chrono: '/juegos/chrono.png',
    memory: '/juegos/memory.png',
    penalty: '/juegos/penalty.png',
}

const games = [
    { title: "Ruleta de la Suerte", desc: "Gira la ruleta y descubre recompensas exclusivas al instante.", image: GAME_IMAGES.roulette, type: "Azar" },
    { title: "Raspa y Gana", desc: "Interactúa con el tablero digital para revelar premios ocultos.", image: GAME_IMAGES.scratch, type: "Instantáneo" },
    { title: "Slots de Energía", desc: "Alinea los símbolos para obtener bonificaciones especiales en tu carga.", image: GAME_IMAGES.slots, type: "Casino" },
    { title: "Dados Alcaraz", desc: "Lanza los dados y suma puntos para escalar en el ranking de socios.", image: GAME_IMAGES.dice, type: "Azar" },
    { title: "Trivia Alcaraz", desc: "Pon a prueba tus conocimientos sobre nuestra estación y servicios.", image: GAME_IMAGES.trivia, type: "Conocimiento" },
    { title: "Reto Chrono", desc: "Detén el cronómetro en el momento exacto para ganar beneficios.", image: GAME_IMAGES.chrono, type: "Habilidad" },
    { title: "Memoria Flash", desc: "Encuentra las parejas de iconos en el menor tiempo posible.", image: GAME_IMAGES.memory, type: "Mente" },
    { title: "Tanda de Penaltis", desc: "Demuestra tu puntería y anota para desbloquear premios.", image: GAME_IMAGES.penalty, type: "Deportes" },
];

export default function GameCatalog() {
    const { user } = useAuth();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isGameModalOpen, setIsGameModalOpen] = useState(false);

    const handlePlayClick = () => {
        if (!user) {
            setIsAuthModalOpen(true);
        } else {
            setIsGameModalOpen(true);
        }
    };

    const handleMapsClick = () => {
        const address = "Km. 332, México 95, Marquelia, 39944 Gro.";
        window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
    };

    return (
        <>
            <section id="juegos" className="py-24 px-6 bg-gray-50 scroll-mt-20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-1 bg-[#006847]/10 text-[#006847] rounded-full font-black text-xs uppercase tracking-widest mb-4"
                        >
                            <Gamepad2 className="w-4 h-4" /> Lista de Dinámicas Disponibles
                        </motion.div>
                        <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-none">
                            CONOCE NUESTROS <span className="text-[#EE3D43]">RETOS</span>
                        </h2>
                        <p className="mt-4 text-gray-500 text-lg font-medium max-w-2xl mx-auto">
                            Cualquiera de estos desafíos está disponible en nuestra estación. Participa, demuestra tu habilidad y **gana premios exclusivos** al finalizar tu carga.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {games.map((game, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={game.image}
                                        alt={game.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4 z-20">
                                        <span className="bg-[#006847] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg">
                                            {game.type}
                                        </span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                        <div className="flex items-center gap-2 text-white text-[10px] font-black uppercase">
                                            <Trophy className="w-3 h-3 text-amber-400" />
                                            Premios Disponibles
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-black text-gray-900 leading-tight mb-2 uppercase italic tracking-tighter">
                                        {game.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 font-medium leading-snug mb-6">
                                        {game.desc}
                                    </p>

                                    <button
                                        onClick={handlePlayClick}
                                        className="w-full py-3 bg-gray-50 hover:bg-[#006847] border border-gray-100 hover:border-[#006847] text-gray-400 hover:text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none"
                                    >
                                        <Play className="w-4 h-4 fill-current" />
                                        Juego Activo
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mt-16 p-10 rounded-[3rem] bg-[#006847] text-white text-center shadow-2xl shadow-[#006847]/30 border border-white/10 flex flex-col items-center gap-8"
                    >
                        <p className="font-black text-2xl md:text-3xl uppercase tracking-tight italic max-w-3xl leading-tight">
                            ¡Todos los juegos otorgan beneficios! <br className="hidden md:block" /> Visítanos en Estación Alcaraz y empieza a ganar.
                        </p>

                        <button
                            onClick={handleMapsClick}
                            className="group flex items-center gap-3 px-8 py-4 bg-[#EE3D43] hover:bg-red-700 text-white rounded-2xl font-black text-sm uppercase tracking-widest transition-all hover:scale-105 shadow-xl shadow-red-600/20 border-none cursor-pointer focus:outline-none"
                        >
                            <MapPin className="w-5 h-5 group-hover:animate-bounce" />
                            Cómo Llegar a la Estación
                        </button>
                    </motion.div>
                </div>
            </section>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
            />

            <PlayerExperienceModal
                isOpen={isGameModalOpen}
                onClose={() => setIsGameModalOpen(false)}
            />
        </>
    );
}