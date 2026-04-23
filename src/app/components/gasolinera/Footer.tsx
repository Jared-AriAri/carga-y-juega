import { Link } from "react-router-dom";
import { Fuel, Twitter, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contacto" className="bg-gray-950 text-white py-20 px-6 scroll-mt-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-[#006847] p-2 rounded-lg">
                                <Fuel className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter">PEMEX</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-8">
                            La gasolinera de México, ahora más divertida que nunca. Carga combustible, acumula puntos y participa por premios increíbles en cada visita a nuestras estaciones.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#EE3D43] hover:shadow-[0_0_15px_rgba(238,61,67,0.4)] transition-all duration-300">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#EE3D43] hover:shadow-[0_0_15px_rgba(238,61,67,0.4)] transition-all duration-300">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#EE3D43] hover:shadow-[0_0_15px_rgba(238,61,67,0.4)] transition-all duration-300">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-black mb-8 text-[#EE3D43] uppercase tracking-[0.2em] text-xs">Secciones</h4>
                        <ul className="space-y-4 text-sm font-bold">
                            <li><a href="#hero" className="text-gray-400 hover:text-white transition-colors">Inicio</a></li>
                            <li><a href="#juegos" className="text-gray-400 hover:text-white transition-colors">Catálogo de Juegos</a></li>
                            <li><a href="#premios" className="text-gray-400 hover:text-white transition-colors">Ranking Nacional</a></li>
                            <li><a href="#mapa" className="text-gray-400 hover:text-white transition-colors">Mapa de Estaciones</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black mb-8 text-[#EE3D43] uppercase tracking-[0.2em] text-xs">Contacto</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-[#006847]" />
                                <span>soporte@pemexactivations.mx</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-[#006847]" />
                                <span>800-PEMEX-ACTIVATIONS</span>
                            </li>
                            <li className="flex items-center gap-3 font-bold text-white">
                                <MapPin className="w-4 h-4 text-[#EE3D43]" />
                                <span>CDMX, México</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black mb-8 text-[#EE3D43] uppercase tracking-[0.2em] text-xs">Legal</h4>
                        <ul className="space-y-4 text-sm font-bold">
                            <li>
                                <Link to="/terminos" className="text-gray-400 hover:text-white transition-colors">
                                    Términos y Condiciones
                                </Link>
                            </li>
                            <li>
                                <Link to="/privacidad" className="text-gray-400 hover:text-white transition-colors">
                                    Aviso de Privacidad
                                </Link>
                            </li>
                            <li>
                                <Link to="/reglas" className="text-gray-400 hover:text-white transition-colors">
                                    Reglas del Juego
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                        © 2026 Pemex México. Todos los derechos reservados.
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-[10px] text-gray-600 font-black tracking-widest uppercase italic">Energía para ganar</span>
                        <div className="flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#006847]" />
                            <div className="w-2 h-2 rounded-full bg-white" />
                            <div className="w-2 h-2 rounded-full bg-[#EE3D43]" />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}