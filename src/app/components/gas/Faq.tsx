import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Zap, Gift, Smartphone, Fuel } from 'lucide-react';

const FAQS = [
    {
        question: "¿Cómo puedo participar en las dinámicas?",
        answer: "Es muy sencillo. Después de realizar tu carga mínima de $150 pesos en combustible Regular o Premium en Servicio Mundial, busca y escanea el código QR que encontrarás disponible en nuestra estación. Esto activará automáticamente los desafíos y juegos en tu aplicación.",
        icon: Smartphone
    },
    {
        question: "¿Qué tipo de premios puedo ganar?",
        answer: "Nuestros premios de arranque incluyen playeras oficiales, gorras exclusivas y litros de combustible gratis para tu vehículo.",
        icon: Gift
    },
    {
        question: "¿Tienen algún costo los juegos?",
        answer: "No, las dinámicas son totalmente gratuitas para nuestros clientes. El único requisito es haber realizado una carga mínima de $150 pesos en combustible Regular o Premium para obtener el acceso a las dinámicas del día.",
        icon: Zap
    },
    {
        question: "¿Dónde puedo canjear mis premios?",
        answer: "Todos tus premios se guardan en tu perfil dentro de la sección 'Mis Premios'. Puedes canjearlos directamente en nuestra sucursal en un horario de 9:00 AM a 6:00 PM presentando el código de beneficio a nuestro personal encargado. Nota: El premio de combustible se aplica únicamente directo al tanque de tu vehículo, por seguridad no se llenará ninguna garrafa o contenedor externo.",
        icon: Fuel
    }
];

export const Faq = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 px-6 bg-white scroll-mt-20">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1 bg-[#F97316]/10 text-[#F97316] rounded-full font-black text-xs uppercase tracking-widest mb-4 border border-[#F97316]/20"
                    >
                        <HelpCircle className="w-4 h-4" /> Centro de Ayuda
                    </motion.div>
                    <h2 className="text-5xl md:text-6xl font-black text-[#171717] leading-none uppercase italic tracking-tighter">
                        PREGUNTAS <span className="text-[#F97316]">FRECUENTES</span>
                    </h2>
                    <p className="mt-4 text-gray-500 text-lg font-medium">
                        Todo lo que necesitas saber para empezar a ganar con Servicio Mundial.
                    </p>
                </div>

                <div className="space-y-4">
                    {FAQS.map((faq, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="border border-gray-100 rounded-[2rem] overflow-hidden bg-[#F8FAFC] hover:border-[#F97316]/30 transition-colors"
                        >
                            <button
                                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-6 md:p-8 text-left bg-transparent border-none cursor-pointer focus:outline-none"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm text-[#F97316]">
                                        <faq.icon className="w-5 h-5" />
                                    </div>
                                    <span className="font-black text-[#171717] text-lg md:text-xl uppercase tracking-tighter italic leading-tight">
                                        {faq.question}
                                    </span>
                                </div>
                                <ChevronDown
                                    className={`w-6 h-6 text-[#F97316] transition-transform duration-500 ${activeIndex === i ? 'rotate-180' : ''}`}
                                />
                            </button>

                            <AnimatePresence>
                                {activeIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: "circOut" }}
                                    >
                                        <div className="px-8 pb-8 md:px-20 text-gray-600 font-medium leading-relaxed">
                                            <div className="pt-2 border-t border-gray-100">
                                                {faq.answer}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-16 p-8 rounded-[2.5rem] bg-[#171717] text-center"
                >
                    <p className="text-white/60 font-bold uppercase text-xs tracking-[0.2em] mb-2">
                        ¿Aún tienes dudas?
                    </p>
                    <p className="text-white font-black text-xl uppercase italic">
                        Contáctanos directamente en la estación de 9:00 AM a 6:00 PM o vía soporte.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};