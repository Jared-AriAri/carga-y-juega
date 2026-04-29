import React from 'react'
import { ArrowLeft, FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface TermsPageProps {
    isModal?: boolean
}

const TermsPage: React.FC<TermsPageProps> = ({ isModal = false }) => {
    const navigate = useNavigate()

    if (isModal) {
        return (
            <div className="px-6 py-4 text-gray-800">
                <div className="space-y-6 text-sm leading-relaxed text-gray-600">
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900 flex items-center gap-2">
                            <FileText className="text-[#006847] shrink-0" size={14} /> 1. Aceptación
                        </h2>
                        <p>Al participar en esta plataforma y sus dinámicas, el usuario acepta de manera expresa los presentes términos y condiciones en su totalidad.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">2. Elegibilidad</h2>
                        <p>Las dinámicas están dirigidas a usuarios que cumplan con los requisitos establecidos por la estación. Nos reservamos el derecho de invalidar participaciones fraudulentas.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">3. Premios y Beneficios</h2>
                        <p>Los premios están sujetos a disponibilidad física y digital. En ningún caso podrán ser canjeados por dinero en efectivo ni son transferibles a terceros.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">4. Modificaciones</h2>
                        <p>Nos reservamos el derecho de modificar, suspender o cancelar cualquier dinámica o premio sin previo aviso cuando causas de fuerza mayor lo justifiquen.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">5. Responsabilidad</h2>
                        <p>La plataforma no se hace responsable por fallas técnicas, de conexión o de hardware del usuario que impidan la correcta conclusión de un juego.</p>
                    </section>

                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 pt-2 border-t border-gray-100">Actualizado: Abril 2026</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden pt-28 pb-20">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-0 left-[-10%] w-[70%] h-[60%] rounded-full blur-[120px] opacity-20 bg-[#006847]" />
                <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[50%] rounded-full blur-[110px] opacity-10 bg-[#EE3D43]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6">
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
                                Normativa Legal
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black mt-6 tracking-tight leading-none uppercase">
                                Términos y <br /> <span className="text-[#006847]">Condiciones</span>
                            </h1>
                            <p className="mt-6 text-base md:text-lg leading-relaxed max-w-2xl font-medium text-white/60">
                                Lineamientos generales de uso de nuestra plataforma interactiva y gestión de recompensas.
                            </p>
                        </div>

                        <div className="space-y-10 text-sm md:text-base leading-relaxed text-white/80 border-t border-white/5 pt-10">
                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white flex items-center gap-3">
                                    <FileText className="text-[#006847]" size={20} /> 1. Aceptación
                                </h2>
                                <p>Al participar en esta plataforma y sus dinámicas, el usuario acepta de manera expresa los presentes términos y condiciones en su totalidad.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">2. Elegibilidad</h2>
                                <p>Las dinámicas están dirigidas a usuarios que cumplan con los requisitos establecidos por la estación. Nos reservamos el derecho de invalidar participaciones fraudulentas o que vulneren el sistema.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">3. Premios y Beneficios</h2>
                                <p>Los premios están sujetos a disponibilidad física y digital. En ningún caso podrán ser canjeados por dinero en efectivo ni son transferibles a terceros bajo ninguna circunstancia.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">4. Modificaciones</h2>
                                <p>Nos reservamos el derecho de modificar, suspender o cancelar cualquier dinámica, premio o puntaje sin previo aviso cuando causas de fuerza mayor o fallas sistémicas lo justifiquen.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">5. Responsabilidad</h2>
                                <p>La plataforma no se hace responsable por fallas técnicas, caídas de conexión a internet o de hardware del usuario que impidan la correcta conclusión de una partida o reclamación de un premio.</p>
                            </section>

                            <div className="pt-12 border-t border-white/10">
                                <div className="flex flex-col md:flex-row justify-between items-center gap-4 opacity-50">
                                    <p className="text-[10px] font-black uppercase tracking-widest italic">Estación Alcaraz</p>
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