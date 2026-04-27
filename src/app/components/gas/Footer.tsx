import { Link } from "react-router-dom";
import { Clock, Mail, Phone, MapPin, ShieldCheck, Settings, Fuel } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contacto" className="bg-gray-950 text-white py-20 px-6 scroll-mt-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-white p-2 rounded-2xl shadow-xl">
                                <img
                                    src="/images/logo.jpg"
                                    alt="Alcaraz Logo"
                                    className="w-16 h-16 rounded-xl object-cover"
                                />
                            </div>
                        </div>
                        <p className="text-gray-400 text-xs font-bold uppercase leading-relaxed tracking-wider">
                            Estación Alcaraz: Calidad en cada gota y premios en cada visita. Tu parada de confianza en Guerrero.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-black mb-8 text-[#EE3D43] uppercase tracking-[0.2em] text-[10px] flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4" /> Administración
                        </h4>
                        <div className="space-y-4 text-[11px] font-bold uppercase tracking-tight">
                            <div>
                                <p className="text-white">Lunes a Viernes</p>
                                <p className="text-gray-500">09:00 HRS A 18:00 HRS</p>
                            </div>
                            <div>
                                <p className="text-white">Sábados</p>
                                <p className="text-gray-500">09:00 HRS A 14:00 HRS</p>
                            </div>
                            <p className="text-[#EE3D43]">Domingos: Descanso</p>
                        </div>

                        <h4 className="font-black mt-8 mb-4 text-[#006847] uppercase tracking-[0.2em] text-[10px] flex items-center gap-2">
                            <Settings className="w-4 h-4" /> Mantenimiento
                        </h4>
                        <div className="text-[11px] font-bold uppercase tracking-tight">
                            <p className="text-white">Lunes a Sábado</p>
                            <p className="text-gray-500">09:00 HRS A 17:00 HRS</p>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-black mb-8 text-[#EE3D43] uppercase tracking-[0.2em] text-[10px] flex items-center gap-2">
                            <Clock className="w-4 h-4" /> Despacho 24 HRS
                        </h4>
                        <ul className="space-y-6 text-[11px] font-bold uppercase tracking-tight">
                            <li className="flex flex-col border-l-2 border-[#006847] pl-4">
                                <span className="text-gray-500 text-[9px]">Primer Turno</span>
                                <span className="text-white">07:00 HRS A 15:00 HRS</span>
                            </li>
                            <li className="flex flex-col border-l-2 border-[#EE3D43] pl-4">
                                <span className="text-gray-500 text-[9px]">Segundo Turno</span>
                                <span className="text-white">15:00 HRS A 22:00 HRS</span>
                            </li>
                            <li className="flex flex-col border-l-2 border-white pl-4">
                                <span className="text-gray-500 text-[9px]">Tercer Turno</span>
                                <span className="text-white">22:00 HRS A 07:00 HRS</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black mb-8 text-[#006847] uppercase tracking-[0.2em] text-[10px]">Ubicación y Contacto</h4>
                        <ul className="space-y-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-[#EE3D43] shrink-0" />
                                <span className="leading-relaxed">
                                    Carr. México-Acapulco KM.332-4,<br />
                                    Col. San José, Juan R. Escudero,<br />
                                    Guerrero, C.P. 39940
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-[#006847]" />
                                <span>contacto@alcaraz.mx</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-[#006847]" />
                                <span>745 454 0000</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-600 text-[9px] font-black uppercase tracking-[0.3em]">
                        © 2026 ESTACIÓN ALCARAZ. ENERGÍA PARA TU CAMINO.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link to="/terminos" className="text-[9px] font-black text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Términos</Link>
                        <div className="w-1 h-1 rounded-full bg-gray-800" />
                        <Link to="/privacidad" className="text-[9px] font-black text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Privacidad</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}