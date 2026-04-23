import { motion } from "framer-motion";
import { Trophy, ArrowUpRight, Gift, Fuel } from "lucide-react";

const DATA = [
    { name: "Ciudad de México", total: "15,240", type: "Premios entregados", color: "text-amber-400", bg: "bg-amber-400/10" },
    { name: "Nuevo León", total: "12,100", type: "Premios entregados", color: "text-slate-300", bg: "bg-slate-300/10" },
    { name: "Jalisco", total: "9,850", type: "Premios entregados", color: "text-orange-400", bg: "bg-orange-400/10" },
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
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Recompensas Activas</span>
                    </motion.div>
                    <h2 className="text-5xl md:text-6xl font-black uppercase leading-none">
                        ESTADOS MÁS <span className="text-[#006847]">PREMIADOS</span>
                    </h2>
                    <p className="mt-4 text-white/40 font-medium max-w-xl mx-auto">
                        Miles de socios ya han canjeado sus beneficios en nuestras estaciones participantes. ¡Carga y descubre tu premio!
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-4">
                    {DATA.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group flex items-center p-6 bg-white/[0.03] border border-white/10 rounded-[2.5rem] hover:bg-white/[0.05] hover:border-[#006847]/50 transition-all duration-500"
                        >
                            <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform`}>
                                <Trophy className={`w-7 h-7 ${item.color}`} />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">{item.name}</h3>
                                    <span className="text-[10px] font-bold text-[#006847] bg-[#006847]/10 px-2 py-0.5 rounded-full border border-[#006847]/20 uppercase">Líder</span>
                                </div>
                                <div className="flex items-center gap-4 mt-1 text-white/40">
                                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest">
                                        <Fuel className="w-3 h-3 text-[#006847]" /> {item.type}
                                    </div>
                                </div>
                            </div>

                            <div className="text-right">
                                <div className="text-2xl md:text-3xl font-black text-[#EE3D43] tabular-nums">
                                    {item.total}
                                </div>
                                <div className="flex items-center justify-end gap-1 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                                    <ArrowUpRight className="w-3 h-3" /> Ganadores hoy
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-[#006847] to-[#004d35] text-white">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-2">Total Litros</p>
                        <p className="text-3xl font-black">1.2M+</p>
                        <p className="text-xs font-bold mt-2 opacity-50 uppercase">Regalados en 2026</p>
                    </div>
                    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 text-white">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-2">Cupones</p>
                        <p className="text-3xl font-black">450K</p>
                        <p className="text-xs font-bold mt-2 opacity-50 uppercase">Canjeados este mes</p>
                    </div>
                    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 text-white">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-2">Estaciones</p>
                        <p className="text-3xl font-black">800+</p>
                        <p className="text-xs font-bold mt-2 opacity-50 uppercase">Con premios activos</p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-12 text-center"
                >
                    <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.3em]">Corte de premios actualizado: Hace 5 minutos</p>
                </motion.div>
            </div>
        </section>
    );
};