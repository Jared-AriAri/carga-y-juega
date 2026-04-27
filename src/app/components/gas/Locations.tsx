import { motion } from "framer-motion";
import { MapPin, Navigation, Zap } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const customIcon = new L.DivIcon({
    className: 'alcaraz-map-marker',
    html: `
        <div class="marker-container">
            <svg viewBox="0 0 24 24" width="26" height="26" stroke="white" stroke-width="3" fill="none">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <div class="marker-pointer"></div>
        </div>`,
    iconSize: [46, 46],
    iconAnchor: [23, 57]
});

export default function Locations() {
    const position: [number, number] = [17.1706, -99.5223];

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
                        Visítanos en nuestra única sucursal en Guerrero. Carga combustible, juega y gana premios al instante.
                    </p>
                </div>

                <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white z-10">
                    <MapContainer center={position} zoom={17} scrollWheelZoom={false} className="h-full w-full">
                        <TileLayer
                            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                            attribution='&copy; OpenStreetMap contributors'
                        />
                        <Marker position={position} icon={customIcon}>
                            <Popup>
                                <div className="p-2 font-sans text-center">
                                    <p className="font-black text-[#006847] uppercase">Estación Alcaraz</p>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">¡Tu premio te espera!</p>
                                </div>
                            </Popup>
                        </Marker>
                    </MapContainer>

                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        className="absolute top-8 right-8 hidden md:block bg-white/95 backdrop-blur-md p-8 rounded-[2.5rem] shadow-2xl border border-white/20 z-[1000] w-96"
                    >
                        <div className="flex items-start gap-5">
                            <div className="bg-[#006847] p-4 rounded-2xl text-white shadow-lg">
                                <Navigation className="w-6 h-6 fill-current" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-black text-gray-900 text-xl leading-tight uppercase italic">Estación Alcaraz</h4>
                                <p className="text-[11px] text-gray-500 font-bold mt-2 uppercase leading-relaxed">
                                    Carretera México-Acapulco KM.332-4, Col. San José, Juan R. Escudero, Guerrero, C.P. 39940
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
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}