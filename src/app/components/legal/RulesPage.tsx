import React from 'react'
import { ArrowLeft, Gamepad2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface RulesPageProps {
    isModal?: boolean
}

const RulesPage: React.FC<RulesPageProps> = ({ isModal = false }) => {
    const navigate = useNavigate()

    if (isModal) {
        return (
            <div className="px-6 py-4 text-gray-800">
                <div className="space-y-6 text-sm leading-relaxed text-gray-600">
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900 flex items-center gap-2">
                            <Gamepad2 className="text-[#EE3D43]" size={14} /> 1. Participación Única
                        </h2>
                        <p>Solo se permite una participación por usuario validado según los criterios de la estación para mantener la equidad en la distribución de premios.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">2. Mecánica de Juego</h2>
                        <p>Cada juego tiene sus propias reglas internas de victoria, límite de tiempo o movimientos. Abandonar o recargar la página resultará en la pérdida de la oportunidad.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">3. Reclamación</h2>
                        <p>Si resultas ganador, se generará un código único (QR o Alfanumérico). Deberás presentarlo al personal autorizado dentro de las instalaciones para tu validación.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">4. Caducidad</h2>
                        <p>Todos los premios tienen una fecha de vencimiento clara que se mostrará en pantalla. Un código expirado no podrá ser canjeado bajo ninguna circunstancia.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-gray-900">5. Faltas</h2>
                        <p>El uso de bots, múltiples cuentas o manipulación del código fuente resultará en el baneo permanente del usuario en futuras dinámicas.</p>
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
                            <div className="inline-flex items-center rounded-full px-4 py-1 text-[10px] font-black tracking-[0.3em] uppercase text-white bg-gradient-to-r from-[#EE3D43] to-[#006847]">
                                Instrucciones
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black mt-6 tracking-tight leading-none uppercase">
                                Reglas de la <br /> <span className="text-[#EE3D43]">Dinámica</span>
                            </h1>
                            <p className="mt-6 text-base md:text-lg leading-relaxed max-w-2xl font-medium text-white/60">
                                Conoce cómo jugar, ganar y reclamar tus recompensas de manera correcta y justa.
                            </p>
                        </div>

                        <div className="space-y-10 text-sm md:text-base leading-relaxed text-white/80 border-t border-white/5 pt-10">
                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white flex items-center gap-3">
                                    <Gamepad2 className="text-[#EE3D43]" size={20} /> 1. Participación Única
                                </h2>
                                <p>Solo se permite una participación por usuario validado según los criterios de la estación para mantener la equidad en la distribución de premios entre todos nuestros clientes.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">2. Mecánica de Juego</h2>
                                <p>Cada juego tiene sus propias reglas internas de victoria, límite de tiempo o cantidad de movimientos. Abandonar la pantalla, cerrar el navegador o recargar la página resultará en la pérdida automática de tu oportunidad de juego.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">3. Reclamación de Premios</h2>
                                <p>Si resultas ganador, el sistema generará un código único y encriptado. Deberás presentar esta pantalla a nuestro personal autorizado directamente en las cajas o centros de canje estipulados para su validación en el sistema.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">4. Caducidad</h2>
                                <p>Todos los premios tienen una fecha de vencimiento y un periodo de reclamación claro que se mostrará junto al código. Un premio expirado es eliminado del sistema y no podrá ser canjeado bajo ninguna circunstancia.</p>
                            </section>

                            <section>
                                <h2 className="text-xl font-black uppercase tracking-tight mb-3 text-white">5. Sanciones</h2>
                                <p>El intento de fraude, uso de bots, creación de múltiples cuentas falsas o manipulación del código del navegador resultará en el baneo permanente del usuario y la anulación de cualquier premio pendiente.</p>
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

export default RulesPage