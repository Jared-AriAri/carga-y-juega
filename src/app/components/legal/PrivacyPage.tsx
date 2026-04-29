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
            <div className="px-6 py-4 text-gray-800">
                <div className="space-y-6 text-sm leading-relaxed text-gray-600">
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900 flex items-center gap-2">
                            <Shield className="text-[#006847] shrink-0" size={14} /> 1. Responsable de los datos
                        </h2>
                        <p>El titular de esta plataforma es quien recaba y trata los datos personales proporcionados por los usuarios de acuerdo con las leyes de protección de datos vigentes en territorio nacional.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">2. Datos que recolectamos</h2>
                        <p>Podemos recolectar información como: nombre completo, correo electrónico, número de teléfono y la información técnica necesaria para la validación de tus juegos y premios.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">3. Finalidad del tratamiento</h2>
                        <p>Tus datos serán utilizados exclusivamente para: permitir tu participación en las dinámicas, acreditar tus puntos de victoria, entrega de premios y análisis de métricas institucionales.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">4. Transferencia de datos</h2>
                        <p>Tus datos no serán vendidos ni compartidos con terceros ajenos a la operación, salvo por proveedores tecnológicos necesarios o por requerimientos legales de autoridades competentes.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">5. Derechos ARCO</h2>
                        <p>Como titular, tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tu información a través de los canales oficiales de atención.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">6. Seguridad</h2>
                        <p>Implementamos medidas técnicas de grado institucional para proteger tus datos contra acceso no autorizado o alteración.</p>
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
                                Protección de Datos
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black mt-6 tracking-tight leading-none uppercase">
                                Aviso de <br /> <span className="text-[#006847]">Privacidad</span>
                            </h1>
                            <p className="mt-6 text-base md:text-lg leading-relaxed max-w-2xl font-medium text-white/60">
                                Tu privacidad es fundamental. Aquí detallamos cómo protegemos y gestionamos tus datos personales.
                            </p>
                        </div>

                        <div className="space-y-10 text-sm md:text-base leading-relaxed text-white/80 border-t border-white/5 pt-10">
                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white flex items-center gap-3">
                                    <Shield className="text-[#006847]" size={20} /> 1. Responsable de los datos
                                </h2>
                                <p>El titular de esta plataforma es quien recaba y trata los datos personales proporcionados por los usuarios de acuerdo con las leyes de protección de datos vigentes en territorio nacional.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">2. Datos que recolectamos</h2>
                                <p>Podemos recolectar información como: nombre completo, correo electrónico, número de teléfono y la información técnica necesaria para la validación de tus juegos y premios.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">3. Finalidad del tratamiento</h2>
                                <p>Tus datos serán utilizados exclusivamente para: permitir tu participación en las dinámicas, acreditar tus puntos de victoria, entrega de premios y análisis de métricas institucionales.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">4. Transferencia de datos</h2>
                                <p>Tus datos no serán vendidos ni compartidos con terceros ajenos a la operación, salvo por proveedores tecnológicos necesarios o por requerimientos legales de autoridades competentes.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">5. Derechos ARCO</h2>
                                <p>Como titular, tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tu información a través de los canales oficiales de atención.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">6. Seguridad</h2>
                                <p>Implementamos medidas técnicas de grado institucional para proteger tus datos contra acceso no autorizado o alteración.</p>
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

export default PrivacyPage