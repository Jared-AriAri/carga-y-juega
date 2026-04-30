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
            <div className="px-6 py-4 text-[#1a1a1a]">
                <div className="space-y-6 text-sm leading-relaxed text-gray-500">
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a] flex items-center gap-2">
                            <FileText className="text-[#F97316] shrink-0" size={14} /> 1. Organizador
                        </h2>
                        <p>Dinámica organizada por ALCARAZ HERMANOS, S.A. DE C.V. para clientes finales en estaciones participantes.</p>
                    </section>
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">2. Requisitos</h2>
                        <p>Ser mayor de edad, residir en México y realizar una carga mínima de $250.00 MXN de combustible Synergy™️.</p>
                    </section>
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">3. Mecánica</h2>
                        <p>Registro de "check-ins" mediante escaneo de QR. Máximo 3 por semana según el tipo de combustible.</p>
                    </section>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 pt-2 border-t border-gray-100">Actualizado: Abril 2026</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-white text-[#1a1a1a] relative overflow-hidden pt-48 pb-20">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-0 left-[-10%] w-[70%] h-[60%] rounded-full blur-[120px] opacity-10 bg-[#F97316]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6">
                <div className="mb-12">
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-black uppercase tracking-widest transition-all active:scale-95 bg-[#1a1a1a] hover:bg-[#F97316] border border-[#1a1a1a] text-white shadow-2xl group"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        Volver al inicio
                    </button>
                </div>

                <div className="rounded-[3rem] border border-gray-100 backdrop-blur-2xl bg-gray-50/50 shadow-2xl overflow-hidden">
                    <div className="px-8 py-12 md:px-16 md:py-20">
                        <div className="mb-16">
                            <div className="inline-flex items-center rounded-full px-5 py-1.5 text-[10px] font-black tracking-[0.3em] uppercase text-white bg-[#F97316]">
                                Reto Alcaraz 2026
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black mt-8 tracking-tighter leading-[0.9] uppercase text-[#1a1a1a]">
                                Términos y <br /> <span className="text-[#F97316]">Condiciones</span>
                            </h1>
                            <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl font-medium text-gray-500">
                                Bases legales y lineamientos de participación para la dinámica organizada por ALCARAZ HERMANOS, S.A. DE C.V.
                            </p>
                        </div>

                        <div className="space-y-12 text-base md:text-lg leading-relaxed text-gray-600 border-t border-gray-100 pt-16">
                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a] flex items-center gap-3">
                                    <FileText className="text-[#F97316]" size={24} /> 1. Organizador y Vigencia
                                </h2>
                                <p>ALCARAZ HERMANOS, S.A. DE C.V. organiza la dinámica "RETO ALCARAZ 2026", vigente del 01 de enero al 31 de marzo de 2026, o hasta agotar existencias de incentivos.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">2. Requisitos de Participación</h2>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>Ser mayor de edad (18 años).</li>
                                    <li>Residir en la República Mexicana.</li>
                                    <li>Realizar una carga mínima de $250.00 MXN (Synergy Extra™️ o Synergy Supreme+™️).</li>
                                    <li>Estar registrado en la plataforma oficial con al menos 10 check-ins iniciales.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">3. Mecánica y Días Especiales</h2>
                                <p>Escaneo de QR para registro de carga. Máximo 3 check-ins semanales por tipo de combustible. Los sábados y domingos otorgan Doble Check-in en cargas mayores a $400.00 MXN.</p>
                                <div className="mt-4 p-6 bg-[#1a1a1a] rounded-2xl text-white">
                                    <p className="font-black uppercase text-[#F97316] mb-2 text-sm tracking-widest">Actividad de Impacto (3x Check-ins):</p>
                                    <p className="text-sm">06 de Enero, 13 de Febrero y 16 de Marzo.</p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">4. Tabla de Incentivos</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { c: 10, v: 40 }, { c: 20, v: 100 }, { c: 30, v: 200 },
                                        { c: 60, v: 450 }, { c: 80, v: 700 }, { c: 100, v: 1000 }
                                    ].map((p, idx) => (
                                        <div key={idx} className="flex justify-between items-center p-4 border border-gray-100 rounded-xl bg-white shadow-sm">
                                            <span className="font-bold text-xs uppercase text-gray-400">{p.c} Check-ins</span>
                                            <span className="font-black text-[#F97316]">Vale de ${p.v}.00</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">5. Entrega y Restricciones</h2>
                                <p>Premios no transferibles ni canjeables por efectivo. El cliente debe validar su cuenta mediante SMS para solicitar el canje. Se prohíbe el uso de sistemas automatizados o fraude bajo pena de descalificación inmediata.</p>
                            </section>

                            <div className="pt-16 border-t border-gray-100">
                                <div className="flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
                                    <p className="text-xs font-black uppercase tracking-widest italic text-[#1a1a1a]">Alcaraz Hermanos, S.A. de C.V.</p>
                                    <p className="text-xs font-black tracking-widest text-[#1a1a1a]">Actualizado: Abril 2026</p>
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