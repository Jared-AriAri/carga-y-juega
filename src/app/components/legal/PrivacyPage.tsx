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
                        <p>ALCARAZ HERMANOS, S.A. DE C.V. es el responsable del tratamiento de los datos personales proporcionados por los usuarios en esta aplicación de conformidad con la legislación mexicana vigente.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">2. Datos que recolectamos</h2>
                        <p>Recabamos: nombre completo, correo electrónico, número telefónico, datos de tickets de compra (monto y tipo de combustible) e información técnica del dispositivo para validación de seguridad.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">3. Finalidad del tratamiento</h2>
                        <p>Tus datos se usan para: gestionar tu participación en las dinámicas del juego, validar tus tickets de consumo, emitir códigos QR de premios, enviar las notificaciones a tu correo y prevenir fraudes.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">4. Transferencia de datos</h2>
                        <p>No comercializamos tus datos. Solo se comparten de forma interna o con proveedores tecnológicos necesarios para el correcto funcionamiento de la aplicación y la entrega de premios.</p>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-tight mb-2 text-[#1a1a1a]">5. Derechos ARCO</h2>
                        <p>Puedes Acceder, Rectificar, Cancelar u Oponerte al uso de tus datos enviando una solicitud formal al correo <b>serviciomundial1@gmail.com</b>.</p>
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
                                Protección de Datos
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black mt-8 tracking-tighter leading-[0.9] uppercase text-[#1a1a1a]">
                                Aviso de <br /> <span className="text-[#F97316]">Privacidad</span>
                            </h1>
                            <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl font-medium text-gray-500">
                                Tu privacidad es fundamental. Aquí detallamos cómo protegemos y gestionamos tus datos personales de forma legal y transparente.
                            </p>
                        </div>

                        <div className="space-y-12 text-base md:text-lg leading-relaxed text-gray-600 border-t border-gray-100 pt-16">
                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a] flex items-center gap-3">
                                    <Shield className="text-[#F97316]" size={24} /> 1. Responsable de los datos
                                </h2>
                                <p><b>ALCARAZ HERMANOS, S.A. DE C.V.</b> es la entidad legal responsable de recabar, proteger y dar tratamiento a los datos personales que proporciones dentro de esta aplicación interactiva, operando bajo los principios de licitud, consentimiento y responsabilidad.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">2. Datos Objeto de Tratamiento</h2>
                                <p>Para participar de manera óptima en la dinámica, el sistema procesará los siguientes datos:</p>
                                <ul className="list-disc pl-6 mt-2 space-y-1 text-sm md:text-base">
                                    <li><b>Identificación:</b> Nombre completo y número telefónico.</li>
                                    <li><b>Contacto:</b> Dirección de correo electrónico (para el envío del premio).</li>
                                    <li><b>Transaccionales:</b> Información del ticket de compra física (monto de $150 o más y tipo de gasolina Regular/Premium).</li>
                                    <li><b>Técnicos:</b> Dirección IP, identificador único de dispositivo y datos de navegación básicos para mitigar intentos de hackeo.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">3. Finalidad del Tratamiento</h2>
                                <p>Utilizamos tu información de manera exclusiva para los siguientes fines necesarios:</p>
                                <ul className="list-disc pl-6 mt-2 space-y-1 text-sm md:text-base">
                                    <li>Validar el cumplimiento de los requisitos de carga de combustible en las estaciones.</li>
                                    <li>Habilitar el entorno del juego interactivo y procesar los resultados de manera transparente.</li>
                                    <li>Generar el código QR de reclamación y enviar los respaldos correspondientes al <b>correo electrónico de tu premio</b>.</li>
                                    <li>Auditar el sistema para evitar el uso de bots, emuladores o cuentas duplicadas.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">4. Transferencia de Datos</h2>
                                <p>Te garantizamos que tus datos personales no serán vendidos, transferidos ni compartidos con empresas ajenas o terceros con fines publicitarios. Las únicas transferencias permitidas son aquellas indispensables para la infraestructura del servidor en la nube o las requeridas explícitamente mediante mandatos judiciales por autoridades competentes.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">5. Ejercicio de Derechos ARCO</h2>
                                <p>Como titular de los datos, tienes el derecho constitucional de <b>Acceder</b> a tus datos, <b>Rectificarlos</b> si son erróneos, <b>Cancelar</b> su almacenamiento o bien <b>Oponerte</b> a fines específicos. Para ejercer cualquiera de estos derechos, basta con enviar una solicitud digital detallando tu petición al correo electrónico <b><a href="mailto:serviciomundial1@gmail.com" className="text-[#F97316] hover:underline transition-colors">serviciomundial1@gmail.com</a></b> o mediante el módulo de soporte de la propia aplicación.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-[#1a1a1a]">6. Medidas de Seguridad</h2>
                                <p>La plataforma almacena tu información en servidores seguros aplicando protocolos de encriptación SSL y controles de acceso restringido. Hacemos todo lo técnicamente posible para asegurar que ningún tercero no autorizado vulnere los folios de tus premios ni tu identidad.</p>
                            </section>

                            <div className="pt-16 border-t border-gray-100">
                                <div className="flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
                                    <p className="text-xs font-black uppercase tracking-widest italic text-[#1a1a1a]">Alcaraz Hermanos, S.A. de C.V.</p>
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

export default PrivacyPage;