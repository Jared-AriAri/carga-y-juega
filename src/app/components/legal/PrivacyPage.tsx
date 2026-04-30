import React from 'react'
import { ArrowLeft, Shield } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface PrivacyPageProps {
    isModal?: boolean
}

const PrivacyPage: React.FC<PrivacyPageProps> = ({ isModal = false }) => {
    const navigate = useNavigate()

    if (isModal) {
        return (
            <div className="px-6 py-4 text-[#1a1a1a]">
                <div className="space-y-6 text-sm leading-relaxed text-gray-500">
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a] flex items-center gap-2">
                            <Shield className="text-[#F97316] shrink-0" size={14} /> 1. Responsable de los datos
                        </h2>
                        <p>El titular de esta plataforma es quien recaba y trata los datos personales proporcionados por los usuarios de acuerdo con las leyes de protección de datos vigentes en territorio nacional.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">2. Datos que recolectamos</h2>
                        <p>Podemos recolectar información como: nombre completo, correo electrónico, número de teléfono y la información técnica necesaria para la validación de tus juegos y premios.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">3. Finalidad del tratamiento</h2>
                        <p>Tus datos serán utilizados exclusivamente para: permitir tu participación en las dinámicas, acreditar tus puntos de victoria, entrega de premios y análisis de métricas institucionales.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">4. Transferencia de datos</h2>
                        <p>Tus datos no serán vendidos ni compartidos con terceros ajenos a la operación, salvo por proveedores tecnológicos necesarios o por requerimientos legales de autoridades competentes.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">5. Derechos ARCO</h2>
                        <p>Como titular, tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tu información a través de los canales oficiales de atención.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">6. Seguridad</h2>
                        <p>Implementamos medidas técnicas de grado institucional para proteger tus datos contra acceso no autorizado o alteración.</p>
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
                                Protección de Datos
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black mt-8 tracking-tighter leading-[0.9] uppercase text-[#1a1a1a]">
                                Aviso de <br /> <span className="text-[#F97316]">Privacidad</span>
                            </h1>
                            <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl font-medium text-gray-500">
                                Tu privacidad es fundamental. Aquí detallamos cómo protegemos y gestionamos tus datos personales.
                            </p>
                        </div>

                        <div className="space-y-12 text-base md:text-lg leading-relaxed text-gray-600 border-t border-gray-100 pt-16">
                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a] flex items-center gap-3">
                                    <Shield className="text-[#F97316]" size={24} /> 1. Responsable de los datos
                                </h2>
                                <p>El titular de esta plataforma es quien recaba y trata los datos personales proporcionados por los usuarios de acuerdo con las leyes de protección de datos vigentes en territorio nacional.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">2. Datos que recolectamos</h2>
                                <p>Podemos recolectar información como: nombre completo, correo electrónico, número de teléfono y la información técnica necesaria para la validación de tus juegos y premios.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">3. Finalidad del tratamiento</h2>
                                <p>Tus datos serán utilizados exclusivamente para: permitir tu participación en las dinámicas, acreditar tus puntos de victoria, entrega de premios y análisis de métricas institucionales.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">4. Transferencia de datos</h2>
                                <p>Tus datos no serán vendidos ni compartidos con terceros ajenos a la operación, salvo por proveedores tecnológicos necesarios o por requerimientos legales de autoridades competentes.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">5. Derechos ARCO</h2>
                                <p>Como titular, tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tu información a través de los canales oficiales de atención.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">6. Seguridad</h2>
                                <p>Implementamos medidas técnicas de grado institucional para proteger tus datos contra acceso no autorizado o alteración.</p>
                            </section>

                            <div className="pt-16 border-t border-gray-100">
                                <div className="flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
                                    <p className="text-xs font-black uppercase tracking-widest italic text-[#1a1a1a]">Servicio Mundial</p>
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

export default PrivacyPage