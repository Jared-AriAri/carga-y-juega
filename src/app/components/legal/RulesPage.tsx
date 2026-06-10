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
            <div className="px-6 py-4 text-[#1a1a1a]">
                <div className="space-y-6 text-sm leading-relaxed text-gray-500">
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a] flex items-center gap-2">
                            <Gamepad2 className="text-[#F97316]" size={14} /> 1. Participación Única
                        </h2>
                        <p>Solo se permite una participación por usuario validado según los criterios de la estación para mantener la equidad en la distribución de premios.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">2. Mecánica de Juego</h2>
                        <p>Cada juego tiene sus propias reglas internas de victoria, límite de tiempo o movimientos. Abandonar o recargar la página resultará en la pérdida de la oportunidad.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">3. Reclamación</h2>
                        <p>Si ganas, se generará un código QR. Deberás presentarlo al personal autorizado de 9:00 am a 6:00 pm junto con tu ticket de compra del mismo día por un consumo mínimo de $150 pesos en gasolina Regular o Premium.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">4. Caducidad</h2>
                        <p>El código QR tiene una vigencia máxima de 24 horas desde su generación. Un código expirado no podrá ser canjeado bajo ninguna circunstancia.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">5. Faltas</h2>
                        <p>El uso de bots, múltiples cuentas o manipulación del código fuente resultará en el baneo permanente del usuario en futuras dinámicas.</p>
                    </section>

                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 pt-2 border-t border-gray-100">Actualizado: Junio 2026</p>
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
                                Instrucciones
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black mt-8 tracking-tighter leading-[0.9] uppercase text-[#1a1a1a]">
                                Reglas de la <br /> <span className="text-[#F97316]">Dinámica</span>
                            </h1>
                            <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl font-medium text-gray-500">
                                Conoce cómo jugar, ganar y reclamar tus recompensas de manera correcta y justa.
                            </p>
                        </div>

                        <div className="space-y-12 text-base md:text-lg leading-relaxed text-gray-600 border-t border-gray-100 pt-16">
                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a] flex items-center gap-3">
                                    <Gamepad2 className="text-[#F97316]" size={24} /> 1. Participación Única
                                </h2>
                                <p>Solo se permite una participación por usuario validado según los criterios de la estación para mantener la equidad en la distribución de premios entre todos nuestros clientes.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">2. Mecánica de Juego</h2>
                                <p>Cada juego tiene sus propias reglas internas de victoria, límite de tiempo o cantidad de movimientos. Abandonar la pantalla, cerrar el navegador o recargar la página resultará en la pérdida automática de tu oportunidad de juego.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">3. Reclamación de Premios</h2>
                                <p>Si resultas ganador, el sistema generará un código QR único. Para hacer válido tu premio, deberás presentar esta pantalla ante nuestro personal autorizado en las cajas en un horario de <b>9:00 am a 6:00 pm</b>, acompañado obligatoriamente del <b>ticket de compra de ese mismo día</b> con un consumo mínimo de <b>$150 pesos</b> en combustible Regular o Premium.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">4. Caducidad</h2>
                                <p>Todos los códigos QR generados tienen una <b>vigencia máxima de 24 horas</b>. Una vez expirado este plazo, el premio se eliminará automáticamente del sistema y no podrá ser reclamado bajo ninguna circunstancia.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">5. Sanciones</h2>
                                <p>El intento de fraude, uso de bots, creación de múltiples cuentas falsas o manipulación del código del navegador resultará en el baneo permanente del usuario y la anulación de cualquier premio pendiente.</p>
                            </section>

                            <div className="pt-16 border-t border-gray-100">
                                <div className="flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
                                    <p className="text-xs font-black uppercase tracking-widest italic text-[#1a1a1a]">Servicio Mundial</p>
                                    <p className="text-xs font-black tracking-widest text-[#1a1a1a]">Actualizado: Junio 2026</p>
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