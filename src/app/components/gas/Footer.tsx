import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contacto" className="bg-gray-950 text-white py-20 px-6 scroll-mt-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16 items-center">
                    <div>
                        <div className="flex flex-col gap-2 mb-6">
                            <div className="flex items-center gap-4 text-[#EE3D43]">
                                <Clock className="w-10 h-10 md:w-12 md:h-12" />
                                <h2 className="text-7xl md:text-9xl font-black italic leading-none tracking-tighter uppercase">
                                    24<span className="text-white">HRS</span>
                                </h2>
                            </div>
                            <p className="text-[#006847] font-black text-sm uppercase tracking-[0.3em] pl-2">
                                Servicio Ininterrumpido
                            </p>
                        </div>
                        <p className="text-gray-400 text-xs font-bold uppercase leading-relaxed tracking-wider max-w-md">
                            Estación Alcaraz: Calidad en cada gota y premios en cada visita. Tu parada de confianza en Guerrero, siempre abierta para ti.
                        </p>
                    </div>

                    <div className="flex flex-col md:items-end md:text-right">
                        <h4 className="font-black mb-8 text-[#006847] uppercase tracking-[0.2em] text-[12px]">Ubicación y Contacto</h4>
                        <ul className="space-y-6 text-[11px] font-bold uppercase tracking-widest text-gray-300">
                            <li className="flex items-start md:justify-end gap-3">
                                <span className="leading-relaxed">
                                    Carr. México-Acapulco KM.332-4,<br />
                                    Col. San José, Juan R. Escudero,<br />
                                    Guerrero, C.P. 39940
                                </span>
                                <MapPin className="w-5 h-5 text-[#EE3D43] shrink-0" />
                            </li>
                            <li className="flex items-center md:justify-end gap-3">
                                <span>contacto@alcaraz.mx</span>
                                <Mail className="w-5 h-5 text-[#006847]" />
                            </li>
                            <li className="flex items-center md:justify-end gap-3">
                                <span>745 454 0000</span>
                                <Phone className="w-5 h-5 text-[#006847]" />
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-600 text-[9px] font-black uppercase tracking-[0.3em]">
                        © 2026 ESTACIÓN ALCARAZ. ENERGÍA PARA TU CAMINO.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link to="/reglas" className="text-[9px] font-black text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Reglas</Link>
                        <div className="w-1 h-1 rounded-full bg-gray-800" />
                        <Link to="/terminos" className="text-[9px] font-black text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Términos</Link>
                        <div className="w-1 h-1 rounded-full bg-gray-800" />
                        <Link to="/privacidad" className="text-[9px] font-black text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Privacidad</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}