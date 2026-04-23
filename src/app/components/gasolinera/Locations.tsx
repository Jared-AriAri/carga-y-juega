import { motion } from "framer-motion";
import { MapPin, Navigation, Zap } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const customIcon = new L.DivIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: #EE3D43; padding: 8px; border-radius: 12px; border: 3px solid white; box-shadow: 0 0 15px rgba(0,0,0,0.2);">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="white" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
         </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 40]
});

export default function Locations() {
    const position: [number, number] = [19.4326, -99.1332];

    return (
        <section id="mapa" className="py-24 px-6 bg-gray-50 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 text-center md:text-left">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl font-black text-gray-900 leading-tight"
                    >
                        UBICA TU <span className="text-[#006847]">ESTACIÓN</span>
                    </motion.h2>
                    <p className="text-xl text-gray-500 mt-4 max-w-2xl">
                        Explora los puntos de carga oficiales donde puedes activar tus juegos y acumular puntos Pemex.
                    </p>
                </div>

                <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white z-10">
                    <MapContainer center={position} zoom={13} scrollWheelZoom={false} className="h-full w-full">
                        <TileLayer
                            {...({
                                attribution: '&copy; OpenStreetMap contributors',
                                url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                            } as any)}
                        />
                        <Marker position={position} icon={customIcon}>
                            <Popup>
                                <div className="p-2 font-sans">
                                    <p className="font-black text-[#006847]">Pemex Reforma</p>
                                    <p className="text-xs text-gray-500">¡Retos activos ahora!</p>
                                </div>
                            </Popup>
                        </Marker>
                    </MapContainer>

                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="absolute top-8 right-8 hidden md:block bg-white/90 backdrop-blur-md p-6 rounded-[2rem] shadow-2xl border border-white/20 z-[1000] w-80"
                    >
                        <div className="flex items-start gap-4">
                            <div className="bg-[#EE3D43] p-4 rounded-2xl text-white shadow-lg shadow-red-500/30">
                                <Navigation className="w-6 h-6 fill-current" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-black text-gray-900 text-lg leading-tight">Reforma Central</h4>
                                <p className="text-sm text-gray-500 font-medium mt-1">Av. Paseo de la Reforma #123</p>

                                <div className="mt-4 flex flex-col gap-2">
                                    <div className="bg-gray-100 p-2 rounded-xl flex items-center gap-2">
                                        <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                                        <span className="text-[10px] font-black uppercase">5 Juegos Activos</span>
                                    </div>
                                    <div className="bg-[#006847]/10 p-2 rounded-xl flex items-center gap-2">
                                        <MapPin className="w-3 h-3 text-[#006847]" />
                                        <span className="text-[10px] font-black uppercase text-[#006847]">Estación Socio Premier</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] md:hidden w-full px-6">
                        <div className="bg-white p-4 rounded-2xl shadow-2xl flex items-center justify-between border border-gray-100">
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase leading-none">Estación cercana</p>
                                <p className="text-sm font-black text-gray-900">Pemex Reforma Central</p>
                            </div>
                            <div className="bg-[#006847] text-white text-[10px] font-black px-3 py-1 rounded-lg">1.2 KM</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}