import { motion } from "framer-motion";
import { MapPin, Navigation, Zap, ExternalLink } from "lucide-react";

export default function Locations() {
    const address = "Carr. México-Acapulco KM.332-4, Col. San José, Juan R. Escudero, Guerrero, C.P. 39940";
    const lat = 17.166882;
    const lng = -99.530807;

    const mapEmbedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`;

    const handleMapsClick = () => {
        const query = encodeURIComponent(`${lat},${lng}`);
        window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
    };

    return (
        <section id="mapa" className="py-24 px-6 bg-[#1a1a1a] scroll-mt-20">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 text-center md:text-left">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl font-black text-white leading-tight uppercase italic tracking-tighter"
                    >
                        NUESTRA <span className="text-[#F97316]">UBICACIÓN</span>
                    </motion.h2>

                    <p className="text-xl text-white/50 mt-4 max-w-2xl font-medium">
                        Visítanos en nuestra única sucursal en Guerrero. Carga combustible, juega y gana premios.
                    </p>
                </div>

                <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/5 z-10 bg-gray-900">
                    <iframe
                        title="Ubicación Servicio Mundial"
                        src={mapEmbedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="grayscale-[0.35] contrast-[1.1] invert-[0.03]"
                    />

                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="absolute top-8 right-8 hidden md:block bg-white/95 backdrop-blur-md p-8 rounded-[2.5rem] shadow-2xl border border-white/20 z-20 w-96"
                    >
                        <div className="flex items-start gap-5">
                            <div className="bg-[#171717] p-4 rounded-2xl text-white shadow-lg">
                                <Navigation className="w-6 h-6 fill-current" />
                            </div>

                            <div className="flex-1">
                                <h4 className="font-black text-[#171717] text-xl leading-tight uppercase italic">
                                    Servicio Mundial
                                </h4>

                                <p className="text-[11px] text-gray-500 font-bold mt-2 uppercase leading-relaxed">
                                    {address}
                                </p>

                                <div className="mt-6 flex flex-col gap-2">
                                    <div className="bg-gray-50 p-3 rounded-xl flex items-center gap-2 border border-gray-100">
                                        <Zap className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-[#171717]">
                                            Dinámicas activas hoy
                                        </span>
                                    </div>

                                    <div className="bg-[#F97316]/10 p-3 rounded-xl flex items-center gap-2 border border-[#F97316]/20">
                                        <MapPin className="w-4 h-4 text-[#F97316]" />
                                        <span className="text-[10px] font-black uppercase text-[#F97316] tracking-widest">
                                            Pin activo en el mapa
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleMapsClick}
                                    className="w-full mt-6 py-4 bg-[#F97316] hover:bg-orange-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:scale-[1.02] shadow-xl shadow-orange-600/20 border-none cursor-pointer focus:outline-none"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    Abrir en Google Maps
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="mt-8 md:hidden">
                    <button
                        onClick={handleMapsClick}
                        className="w-full py-5 bg-[#F97316] text-white rounded-[2rem] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-orange-600/20 border-none cursor-pointer"
                    >
                        <Navigation className="w-5 h-5 fill-current" />
                        Obtener Direcciones
                    </button>
                </div>
            </div>
        </section>
    );
}