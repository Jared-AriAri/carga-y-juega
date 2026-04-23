import React from 'react'
import { ArrowLeft, Trophy, Zap, AlertTriangle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const RulesPage: React.FC = () => {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden pt-28 pb-20">
            {/* Efectos de fondo PEMEX */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-0 left-[-10%] w-[70%] h-[60%] rounded-full blur-[120px] opacity-20 bg-[#006847]" />
                <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[50%] rounded-full blur-[110px] opacity-10 bg-[#EE3D43]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6">
                {/* Botón Volver */}
                <div className="mb-8">
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-black uppercase tracking-widest transition-all active:scale-95 bg-white/5 hover:bg-white/10 border border-white/10 text-white shadow-xl group"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        Volver al inicio
                    </button>
                </div>

                <div className="rounded-[2.5rem] border border-white/10 backdrop-blur-2xl bg-white/[0.03] shadow-2xl overflow-hidden">
                    <div className="px-8 py-10 md:px-14 md:py-16">
                        <div className="mb-10">
                            <div className="inline-flex items-center rounded-full px-4 py-1 text-[10px] font-black tracking-[0.3em] uppercase text-white bg-gradient-to-r from-[#006847] to-[#EE3D43]">
                                Fair Play
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black mt-6 tracking-tight leading-none uppercase">
                                Reglas del <br /> <span className="text-[#EE3D43]">Juego</span>
                            </h1>
                            <p className="mt-6 text-base md:text-lg leading-relaxed max-w-2xl font-medium text-white/60">
                                Sigue estas directrices para asegurar una participación válida y una competencia justa para todos los socios.
                            </p>
                        </div>

                        <div className="space-y-10 text-sm md:text-[15px] leading-7 text-white/80">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-6 rounded-[2rem] border bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                                    <Trophy className="mb-4 text-[#EE3D43]" size={32} />
                                    <h3 className="font-black text-white text-lg uppercase tracking-tight mb-2">Participación Única</h3>
                                    <p className="opacity-70 leading-snug">Cada usuario podrá participar el número de veces determinado por la carga de combustible. Intentos mediante identidades falsas serán descalificados.</p>
                                </div>
                                <div className="p-6 rounded-[2rem] border bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                                    <Zap className="mb-4 text-[#006847]" size={32} />
                                    <h3 className="font-black text-white text-lg uppercase tracking-tight mb-2">Puntuación Real</h3>
                                    <p className="opacity-70 leading-snug">El sistema registra puntuaciones y tiempos de forma automatizada. En caso de empate, el criterio de desempate será definido por el orden cronológico.</p>
                                </div>
                            </div>

                            <section className="bg-[#EE3D43]/10 p-8 rounded-[2rem] border border-[#EE3D43]/20">
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 flex items-center gap-3 text-white">
                                    <AlertTriangle className="text-[#EE3D43]" size={24} /> Sistema Antifraude
                                </h2>
                                <p>Cualquier uso de bots, scripts de automatización, alteración del código fuente o manipulación del hardware para obtener ventajas indebidas resultará en la anulación inmediata de puntos y baneo permanente.</p>
                            </section>

                            <section className="pl-2">
                                <h2 className="text-xl font-black uppercase tracking-tight mb-4 text-white">Premios y Recompensas</h2>
                                <ul className="space-y-4">
                                    <li className="flex gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#006847] mt-2 shrink-0" />
                                        <p>Los premios son intransferibles y no canjeables por dinero en efectivo.</p>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#006847] mt-2 shrink-0" />
                                        <p>PEMEX se reserva el derecho de validar la identidad de los ganadores en la estación correspondiente.</p>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#006847] mt-2 shrink-0" />
                                        <p>Los cupones digitales tienen fechas de caducidad específicas que se muestran al momento de ganar.</p>
                                    </li>
                                </ul>
                            </section>

                            <section className="pl-2">
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">Decisión Final</h2>
                                <p>En cualquier situación no prevista en estas reglas, la decisión del equipo organizador de PEMEX será final e inapelable para mantener el espíritu de la dinámica institucional.</p>
                            </section>

                            <div className="pt-12 border-t border-white/10">
                                <div className="flex flex-col md:flex-row justify-between items-center gap-4 opacity-50">
                                    <p className="text-[10px] font-black uppercase tracking-widest italic">PEMEX® - Energía para ganar</p>
                                    <p className="text-[10px] font-black tracking-widest">Actualizado: Abril 2026</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RulesPage