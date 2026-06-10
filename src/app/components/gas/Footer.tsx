import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contacto" className="bg-white text-[#171717] py-20 px-6 scroll-mt-20 border-t border-gray-100">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16 items-center">
                    <div className="flex flex-col items-center lg:items-start order-2 lg:order-1">
                        <img
                            src="/images/logo.jpg"
                            alt="Servicio Mundial Logo"
                            className="h-32 md:h-40 w-auto mb-6 transition-transform hover:scale-105"
                        />

                        <p className="text-gray-500 text-[10px] font-bold uppercase leading-relaxed tracking-wider max-w-xs text-center lg:text-left">
                            Servicio Mundial: Calidad en cada gota y premios en cada visita. Tu parada de confianza en Guerrero.
                        </p>

                        <div className="flex items-center gap-3 mt-6">
                            <a
                                href="https://www.instagram.com/servicio_mundial/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram Servicio Mundial"
                                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#F97316] hover:border-[#F97316] transition-colors"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>

                            <a
                                href="https://www.facebook.com/profile.php?id=61590098190174"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook Servicio Mundial"
                                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#F97316] hover:border-[#F97316] transition-colors"
                            >
                                <Facebook className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center text-center order-1 lg:order-2">
                        <div className="flex items-center gap-4 text-[#F97316]">
                            <Clock className="w-10 h-10 md:w-14 md:h-14" />
                            <h2 className="text-7xl md:text-9xl font-black italic leading-none tracking-tighter uppercase">
                                24<span className="text-[#171717]">HRS</span>
                            </h2>
                        </div>

                        <p className="text-[#F97316] font-black text-sm uppercase tracking-[0.4em] mt-2">
                            Servicio Ininterrumpido
                        </p>
                    </div>

                    <div className="flex flex-col items-center lg:items-end lg:text-right order-3">
                        <h4 className="font-black mb-6 text-[#F97316] uppercase tracking-[0.2em] text-[12px]">
                            Ubicación y Contacto
                        </h4>

                        <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest text-gray-600">
                            <li className="flex items-start lg:justify-end gap-4">
                                <span className="leading-relaxed">
                                    Carretera México-Acapulco KM.332-4,<br />
                                    Col. San José, Juan R. Escudero,<br />
                                    Guerrero, C. P. 39940
                                </span>
                                <MapPin className="w-5 h-5 text-[#F97316] shrink-0" />
                            </li>

                            <li className="flex items-center lg:justify-end gap-4">
                                <a
                                    href="mailto:serviciomundial1@gmail.com"
                                    className="hover:text-[#F97316] transition-colors"
                                >
                                    serviciomundial1@gmail.com
                                </a>
                                <Mail className="w-5 h-5 text-[#F97316] shrink-0" />
                            </li>

                            <li className="flex items-center lg:justify-end gap-4">
                                <a
                                    href="tel:7454540000"
                                    className="hover:text-[#F97316] transition-colors"
                                >
                                    744 383 9987
                                </a>
                                <Phone className="w-5 h-5 text-[#F97316] shrink-0" />
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-400 text-[9px] font-black uppercase tracking-[0.3em] text-center md:text-left">
                        © 2026 SERVICIO MUNDIAL. ENERGÍA PARA TU CAMINO.
                    </p>

                    <div className="flex items-center gap-4">
                        <Link to="/reglas" className="text-[9px] font-black text-gray-400 hover:text-[#F97316] uppercase tracking-widest transition-colors">
                            Reglas
                        </Link>
                        <div className="w-1 h-1 rounded-full bg-gray-200" />
                        <Link to="/terminos" className="text-[9px] font-black text-gray-400 hover:text-[#F97316] uppercase tracking-widest transition-colors">
                            Términos
                        </Link>
                        <div className="w-1 h-1 rounded-full bg-gray-200" />
                        <Link to="/privacidad" className="text-[9px] font-black text-gray-400 hover:text-[#F97316] uppercase tracking-widest transition-colors">
                            Privacidad
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}