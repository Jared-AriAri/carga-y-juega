import { motion } from "framer-motion";
import { MapPin, Navigation, Zap, ExternalLink } from "lucide-react";

export default function Locations() {
    const address = "CARRETERA MEXICO-ACAPULCO KM.332-4, COL. SAN JOSE, Juan R. Escudero, Guerrero, C. P. 39940";
    const coordinates = `17°10'01.5"N 99°31'50.8"W`;
    const latitude = "17.167083";
    const longitude = "-99.530778";
    const mapsQuery = encodeURIComponent(`${latitude},${longitude}`);
    const mapEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&z=17&output=embed`;

    const handleMapsClick = () => {
        window.open(`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`, "_blank");
    };

    const handleDirectionsClick = () => {
        window.open(`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`, "_blank");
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
                        NUESTRA <span className="text-[#F97316]">ESTACIÓN</span>
                    </motion.h2>

                    <p className="text-xl text-white/50 mt-4 max-w-2xl font-medium">
                        Visítanos en nuestra estación en Guerrero. Carga combustible, juega y gana premios.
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
                        className="absolute top-8 right-8 hidden md:block bg-white/95 backdrop-blur-md p-8 rounded-[2.5rem] shadow-2xl border border-white/20 z-40 w-96"
                    >
                        <div className="flex items-start gap-5">
                            <div className="bg-[#171717] p-4 rounded-2xl text-white shadow-lg">
                                <Navigation className="w-6 h-6 fill-current" />
                            </div>

                            <div className="flex-1">
                                <h4 className="font-black text-[#171717] text-xl leading-tight uppercase italic">
                                    Servicio Mundial
                                </h4>

                                <button
                                    onClick={handleMapsClick}
                                    className="text-left text-[11px] text-gray-500 hover:text-[#F97316] font-bold mt-2 uppercase leading-relaxed border-none bg-transparent p-0 cursor-pointer transition-colors"
                                >
                                    {address}
                                </button>

                                <p className="text-left text-[10px] text-gray-400 font-black mt-3 uppercase tracking-widest leading-relaxed">
                                    {coordinates}
                                </p>

                                <div className="mt-6 flex flex-col gap-2">
                                    <div className="bg-gray-50 p-3 rounded-xl flex items-center gap-2 border border-gray-100">
                                        <Zap className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-[#171717]">
                                            Dinámicas activas hoy
                                        </span>
                                    </div>

                                    <button
                                        onClick={handleMapsClick}
                                        className="bg-[#F97316]/10 p-3 rounded-xl flex items-center gap-2 border border-[#F97316]/20 cursor-pointer hover:bg-[#F97316]/15 transition-all text-left"
                                    >
                                        <MapPin className="w-4 h-4 text-[#F97316]" />
                                        <span className="text-[10px] font-black uppercase text-[#F97316] tracking-widest">
                                            Ver ubicación exacta
                                        </span>
                                    </button>
                                </div>

                                <button
                                    onClick={handleDirectionsClick}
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
                    <div className="mb-4 rounded-[2rem] bg-white p-5 border border-gray-100 shadow-xl">
                        <div className="flex items-start gap-4">
                            <div className="bg-[#F97316] p-3 rounded-2xl text-white shadow-lg shadow-orange-600/20">
                                <MapPin className="w-5 h-5 fill-current" />
                            </div>

                            <div className="flex-1">
                                <h4 className="font-black text-[#171717] text-lg leading-tight uppercase italic">
                                    Servicio Mundial
                                </h4>

                                <button
                                    onClick={handleMapsClick}
                                    className="text-left text-[11px] text-gray-500 font-bold mt-2 uppercase leading-relaxed border-none bg-transparent p-0 cursor-pointer"
                                >
                                    {address}
                                </button>

                                <p className="text-left text-[10px] text-gray-400 font-black mt-3 uppercase tracking-widest leading-relaxed">
                                    {coordinates}
                                </p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleDirectionsClick}
                        className="w-full py-5 bg-[#F97316] text-white rounded-[2rem] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-orange-600/20 border-none cursor-pointer"
                    >
                        <Navigation className="w-5 h-5 fill-current" />
                        Obtener Dirección
                    </button>
                </div>
            </div>
        </section>
    );
}