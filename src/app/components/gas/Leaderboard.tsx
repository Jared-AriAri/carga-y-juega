import { motion } from "framer-motion";
import { Trophy, Gift, Fuel, Coffee, Sparkles, Star } from "lucide-react";

const PREMIOS = [
    {
        name: "Combustible Gratis",
        detail: "Cargas de hasta 20 Litros",
        desc: "Participa por el beneficio máximo para nuestros socios.",
        color: "text-amber-400",
        bg: "bg-amber-400/10",
        icon: Fuel
    },
    {
        name: "Tienda Alcaraz",
        detail: "Snacks, Café y Bebidas",
        desc: "Podrás obtener cupones canjeables en nuestra tienda.",
        color: "text-slate-300",
        bg: "bg-slate-300/10",
        icon: Coffee
    },
    {
        name: "Servicio de Lavado",
        detail: "Lavado Premium Exterior",
        desc: "Tu auto podría quedar impecable por cortesía de la casa.",
        color: "text-blue-400",
        bg: "bg-blue-400/10",
        icon: Sparkles
    },
];

export const Leaderboard = () => {
    return (
        <section id="premios" className="py-24 bg-[#020617] text-white overflow-hidden scroll-mt-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1 bg-[#EE3D43]/20 text-[#EE3D43] rounded-full mb-4 border border-[#EE3D43]/30"
                    >
                        <Gift className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Dinámicas en Estación</span>
                    </motion.div>
                    <h2 className="text-5xl md:text-6xl font-black uppercase leading-none">
                        ¿QUÉ PUEDES <span className="text-[#006847]">GANAR?</span>
                    </h2>
                    <p className="mt-4 text-white/40 font-medium max-w-xl mx-auto">
                        Con cada carga, escanea el código QR para participar en nuestras dinámicas. Juega y obtén la oportunidad de ganar beneficios exclusivos en Estación Alcaraz.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-4">
                    {PREMIOS.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group flex items-center p-6 bg-white/[0.03] border border-white/10 rounded-[2.5rem] hover:bg-white/[0.05] hover:border-[#006847]/50 transition-all duration-500"
                        >
                            <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform`}>
                                <item.icon className={`w-7 h-7 ${item.color}`} />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">{item.name}</h3>
                                    <span className="text-[9px] font-bold text-[#006847] bg-[#006847]/10 px-2 py-0.5 rounded-full border border-[#006847]/20 uppercase">En Juego</span>
                                </div>
                                <p className="text-[11px] md:text-xs font-bold text-white/40 uppercase mt-1 tracking-wider">
                                    {item.detail}
                                </p>
                            </div>

                            <div className="hidden md:block max-w-[200px] text-right mr-4">
                                <p className="text-[10px] font-medium text-white/30 italic">
                                    {item.desc}
                                </p>
                            </div>

                            <div className="text-right">
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#EE3D43] group-hover:border-[#EE3D43] transition-all">
                                    <Trophy className="w-4 h-4 text-white/20 group-hover:text-white" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-[#006847] to-[#004d35] text-white shadow-xl shadow-[#006847]/20">
                        <div className="flex items-center gap-2 mb-4">
                            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                            <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Participación</p>
                        </div>
                        <p className="text-3xl font-black">ACTIVA</p>
                        <p className="text-[10px] font-bold mt-2 opacity-60 uppercase tracking-tighter">Sujeto a resultado de la dinámica</p>
                    </div>

                    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 text-white">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">Estado</p>
                        <p className="text-3xl font-black text-[#EE3D43]">DINÁMICO</p>
                        <p className="text-[10px] font-bold mt-2 opacity-40 uppercase">Premios no garantizados</p>
                    </div>

                    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 text-white">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">Tu Estación</p>
                        <p className="text-3xl font-black">ALCARAZ</p>
                        <p className="text-[10px] font-bold mt-2 opacity-40 uppercase">Carga y prueba tu suerte</p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-12 text-center"
                >
                    <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.3em]">Participación válida solo en Estación Alcaraz • Sujeto a disponibilidad • 2026</p>
                </motion.div>
            </div>
        </section>
    );
};