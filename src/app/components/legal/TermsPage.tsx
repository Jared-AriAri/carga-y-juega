import React from 'react'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const TermsPage: React.FC = () => {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden pt-28 pb-20">
            {/* Efectos de fondo */}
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
                        <div className="mb-12">
                            <div className="inline-flex items-center rounded-full px-4 py-1 text-[10px] font-black tracking-[0.3em] uppercase text-white bg-gradient-to-r from-[#006847] to-[#EE3D43]">
                                Marco Legal Institucional
                            </div>

                            <h1 className="text-4xl md:text-5xl font-black mt-6 tracking-tight leading-none uppercase">
                                Términos de <br /> <span className="text-[#006847]">Participación</span>
                            </h1>

                            <p className="mt-6 text-base md:text-lg leading-relaxed max-w-2xl font-medium text-white/60">
                                Al interactuar con las activaciones digitales de **PEMEX**, usted acepta de conformidad los presentes lineamientos de uso y participación.
                            </p>
                        </div>

                        <div className="space-y-10 text-sm md:text-base leading-relaxed text-white/80">
                            <section className="group">
                                <div className="flex items-center gap-3 mb-4">
                                    <ShieldCheck className="w-6 h-6 text-[#006847]" />
                                    <h2 className="text-xl font-black uppercase tracking-tight text-white">1. Ámbito de Aplicación</h2>
                                </div>
                                <p className="pl-9">Los presentes términos rigen todas las activaciones, dinámicas y juegos digitales desarrollados para PEMEX. El uso de la plataforma constituye su aceptación automática de estas reglas.</p>
                            </section>

                            <section className="pl-9">
                                <h2 className="text-xl font-black uppercase tracking-tight mb-4 text-white">2. Elegibilidad</h2>
                                <p>Podrán participar todas las personas físicas que cumplan con los requisitos de edad y localización especificados en cada dinámica. PEMEX se reserva el derecho de verificar la autenticidad de los datos proporcionados.</p>
                            </section>

                            <section className="pl-9">
                                <h2 className="text-xl font-black uppercase tracking-tight mb-4 text-white">3. Mecánicas y Premios</h2>
                                <p>La obtención de beneficios está sujeta al cumplimiento estricto de las reglas del juego. Los premios son intransferibles y están sujetos a disponibilidad o cambios sin previo aviso por causas de fuerza mayor.</p>
                            </section>

                            <section className="pl-9">
                                <h2 className="text-xl font-black uppercase tracking-tight mb-4 text-white">4. Restricciones de Uso</h2>
                                <p>Queda prohibida cualquier técnica de automatización (bots), ingeniería inversa o manipulación de resultados. Dichas conductas resultarán en la anulación de participaciones y bloqueo definitivo del usuario.</p>
                            </section>

                            <section className="pl-9">
                                <h2 className="text-xl font-black uppercase tracking-tight mb-4 text-white">5. Protección de Datos</h2>
                                <p>Su información personal está protegida conforme a nuestra Política de Privacidad. Solo se utilizará para fines de contacto, entrega de premios y análisis de métricas institucionales.</p>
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

export default TermsPage