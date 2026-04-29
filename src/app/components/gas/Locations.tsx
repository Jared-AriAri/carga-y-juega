import { motion } from "framer-motion";
import { MapPin, Navigation, Zap, ExternalLink } from "lucide-react";

export default function Locations() {
    const address = "Carr. México-Acapulco KM.332-4, Col. San José, Juan R. Escudero, Guerrero, C.P. 39940";
    const lat = 17.166882;
    const lng = -99.530807;

    const mapEmbedUrl = `https://www.google.com/maps?q=${lat},${lng}&hl=es&z=17&output=embed`;

    const handleMapsClick = () => {
        const query = encodeURIComponent(`Estación Alcaraz, ${address}`);
        window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
    };

    return (
        <section id="mapa" className="py-24 px-6 bg-gray-50 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 text-center md:text-left">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl font-black text-gray-900 leading-tight uppercase italic tracking-tighter"
                    >
                        NUESTRA <span className="text-[#006847]">UBICACIÓN</span>
                    </motion.h2>
                    <p className="text-xl text-gray-500 mt-4 max-w-2xl font-medium">
                        Visítanos en nuestra única sucursal en Guerrero. Carga combustible, juega y gana premios.
                    </p>
                </div>

                <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white z-10 bg-gray-200">
                    <iframe
                        title="Ubicación Estación Alcaraz"
                        src={mapEmbedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="contrast-[1.05]"
                    ></iframe>

                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        className="absolute top-8 right-8 hidden md:block bg-white/95 backdrop-blur-md p-8 rounded-[2.5rem] shadow-2xl border border-white/20 z-20 w-96"
                    >
                        <div className="flex items-start gap-5">
                            <div className="bg-[#006847] p-4 rounded-2xl text-white shadow-lg">
                                <Navigation className="w-6 h-6 fill-current" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-black text-gray-900 text-xl leading-tight uppercase italic">Estación Alcaraz</h4>
                                <p className="text-[11px] text-gray-500 font-bold mt-2 uppercase leading-relaxed">
                                    {address}
                                </p>
                                <div className="mt-6 flex flex-col gap-2">
                                    <div className="bg-gray-100 p-3 rounded-xl flex items-center gap-2">
                                        <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Dinámicas activas hoy</span>
                                    </div>
                                    <div className="bg-[#EE3D43]/10 p-3 rounded-xl flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-[#EE3D43]" />
                                        <span className="text-[10px] font-black uppercase text-[#EE3D43] tracking-widest">Sede Única</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleMapsClick}
                                    className="w-full mt-6 py-4 bg-[#EE3D43] hover:bg-red-700 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:scale-[1.02] shadow-xl shadow-red-600/20 border-none cursor-pointer focus:outline-none"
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
                        className="w-full py-5 bg-[#EE3D43] text-white rounded-[2rem] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl border-none cursor-pointer"
                    >
                        <Navigation className="w-5 h-5 fill-current" />
                        Obtener Direcciones
                    </button>
                </div>
            </div>
        </section>
    );
}