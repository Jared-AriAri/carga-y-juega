import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Camera,
    AlertCircle,
    Loader2,
    CheckCircle2,
    X,
    ArrowRight,
    Gift,
    History,
    QrCode,
    RotateCcw
} from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";

export const ClaimsTab = ({ claims, redeemReward }: any) => {
    const [isScanning, setIsScanning] = useState(false);
    const [scannerStarting, setScannerStarting] = useState(false);
    const [scannerStarted, setScannerStarted] = useState(false);
    const [manualCode, setManualCode] = useState("");
    const [status, setStatus] = useState<{ type: "success" | "error" | "idle"; msg: string; data?: any }>({ type: "idle", msg: "" });
    const [loading, setLoading] = useState(false);
    const [cameraError, setCameraError] = useState("");

    const scannerRef = useRef<Html5Qrcode | null>(null);
    const isProcessingRef = useRef(false);
    const isMountedRef = useRef(true);
    const scannerIdRef = useRef(`reader-${Math.random().toString(36).slice(2)}`);

    const scannerId = scannerIdRef.current;

    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    const stopCamera = async (updateState = true) => {
        const scanner = scannerRef.current;

        if (scanner) {
            try {
                await scanner.stop();
            } catch {
            }

            try {
                scanner.clear();
            } catch {
            }

            scannerRef.current = null;
        }

        if (updateState && isMountedRef.current) {
            setScannerStarted(false);
            setScannerStarting(false);
        }
    };

    useEffect(() => {
        isMountedRef.current = true;

        return () => {
            isMountedRef.current = false;
            stopCamera(false);
        };
    }, []);

    const handleRedeem = async (code: string) => {
        const cleanCode = String(code || "").trim();

        if (!cleanCode) return;

        setLoading(true);
        setStatus({ type: "idle", msg: "" });

        try {
            const res = await redeemReward(cleanCode);

            if (res.success) {
                setStatus({
                    type: "success",
                    msg: "CANJE EXITOSO",
                    data: {
                        code: cleanCode,
                        title: res.prizeName
                    }
                });
                setManualCode("");
            } else {
                setStatus({
                    type: "error",
                    msg: res.error || "CÓDIGO INVÁLIDO"
                });
            }
        } catch {
            setStatus({
                type: "error",
                msg: "ERROR DE RED"
            });
        } finally {
            setLoading(false);
        }
    };

    const closeScanner = async () => {
        await stopCamera();
        setIsScanning(false);
        setCameraError("");
        isProcessingRef.current = false;
    };

    const openScanner = () => {
        setStatus({ type: "idle", msg: "" });
        setCameraError("");
        setScannerStarted(false);
        setScannerStarting(false);
        isProcessingRef.current = false;
        setIsScanning(true);
    };

    const startCamera = async () => {
        if (scannerStarting || scannerStarted) return;

        setCameraError("");
        setScannerStarting(true);
        setStatus({ type: "idle", msg: "" });
        isProcessingRef.current = false;

        try {
            if (!window.isSecureContext) {
                throw new Error("IPHONE REQUIERE HTTPS PARA USAR LA CÁMARA");
            }

            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                throw new Error("CÁMARA NO SOPORTADA EN ESTE NAVEGADOR");
            }

            const readerElement = document.getElementById(scannerId);

            if (!readerElement) {
                throw new Error("CONTENEDOR DEL ESCÁNER NO LISTO");
            }

            await stopCamera(false);
            await delay(150);

            readerElement.innerHTML = "";

            const cameras = await Html5Qrcode.getCameras();

            if (!cameras || cameras.length === 0) {
                throw new Error("NO SE ENCONTRARON CÁMARAS DISPONIBLES");
            }

            const backCamera =
                cameras.find((camera) => /back|rear|environment|trasera|posterior/i.test(camera.label || "")) ||
                cameras[cameras.length - 1];

            const scanner = new Html5Qrcode(scannerId);
            scannerRef.current = scanner;

            const config = {
                fps: 8,
                qrbox: (viewfinderWidth: number, viewfinderHeight: number) => {
                    const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
                    const size = Math.max(180, Math.floor(minEdge * 0.72));

                    return {
                        width: size,
                        height: size
                    };
                },
                aspectRatio: 1.0,
                disableFlip: false
            };

            const successCallback = (decodedText: string) => {
                if (isProcessingRef.current) return;

                isProcessingRef.current = true;

                const decodedCode = String(decodedText || "").trim();

                Promise.resolve()
                    .then(async () => {
                        await stopCamera();
                        if (isMountedRef.current) {
                            setIsScanning(false);
                            setCameraError("");
                        }
                        await handleRedeem(decodedCode);
                    })
                    .catch(() => {
                        if (isMountedRef.current) {
                            setStatus({ type: "error", msg: "ERROR AL VALIDAR QR" });
                        }
                    });
            };

            const errorCallback = () => { };

            try {
                await scanner.start(backCamera.id, config, successCallback, errorCallback);
            } catch {
                try {
                    await scanner.start({ facingMode: "environment" }, config, successCallback, errorCallback);
                } catch {
                    await scanner.start({ facingMode: "user" }, config, successCallback, errorCallback);
                }
            }

            if (isMountedRef.current) {
                setScannerStarted(true);
                setScannerStarting(false);
                setCameraError("");
            }
        } catch (err: any) {
            await stopCamera(false);

            if (isMountedRef.current) {
                setScannerStarted(false);
                setScannerStarting(false);
                setCameraError(err?.message || "PERMISO DENEGADO O CÁMARA NO SOPORTADA");
            }
        }
    };

    return (
        <div className="space-y-6">
            <style>{`
                #${scannerId} {
                    width: 100% !important;
                    height: 100% !important;
                    border: none !important;
                    background: #000 !important;
                    position: absolute !important;
                    inset: 0 !important;
                    overflow: hidden !important;
                }

                #${scannerId} video {
                    border-radius: 3.25rem !important;
                    object-fit: cover !important;
                    width: 100% !important;
                    height: 100% !important;
                    position: absolute !important;
                    top: 0 !important;
                    left: 0 !important;
                }

                #${scannerId} canvas {
                    width: 100% !important;
                    height: 100% !important;
                    object-fit: cover !important;
                }

                #${scannerId}__scan_region {
                    width: 100% !important;
                    height: 100% !important;
                    position: absolute !important;
                    inset: 0 !important;
                }

                #${scannerId}__scan_region img {
                    display: none !important;
                }

                #${scannerId}__dashboard {
                    display: none !important;
                }

                #qr-shaded-region {
                    border-radius: 3.25rem !important;
                }

                @keyframes scan {
                    0% {
                        transform: translateY(-105px);
                        opacity: 0;
                    }

                    15% {
                        opacity: 1;
                    }

                    50% {
                        opacity: 1;
                    }

                    100% {
                        transform: translateY(105px);
                        opacity: 0;
                    }
                }
            `}</style>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                    onClick={openScanner}
                    className="group relative flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#F97316] via-[#EA580C] to-[#C2410C] text-white rounded-[2.5rem] border-none cursor-pointer shadow-xl shadow-orange-900/20 active:scale-95 transition-all overflow-hidden"
                >
                    <Camera className="w-8 h-8 mb-3 relative z-10" />
                    <span className="font-black text-[10px] uppercase tracking-[0.2em] relative z-10">
                        Escanear QR
                    </span>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                </button>

                <div className="p-8 bg-white rounded-[2.5rem] border border-[#E5E7EB] flex flex-col justify-center shadow-sm">
                    <span className="text-[9px] font-black text-[#6B7280] uppercase tracking-widest mb-4 italic">
                        Entrada Manual
                    </span>

                    <div className="relative">
                        <input
                            type="text"
                            placeholder="CÓDIGO DE PREMIO"
                            value={manualCode}
                            onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                            className="w-full pl-6 pr-14 py-4 bg-[#F3F4F6] border border-[#E5E7EB] rounded-2xl text-sm font-black outline-none focus:ring-2 focus:ring-[#F97316] text-[#1A1A1A] transition-all"
                        />

                        <button
                            onClick={() => handleRedeem(manualCode)}
                            disabled={!manualCode || loading}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-[#1A1A1A] text-white rounded-xl border-none hover:bg-[#F97316] transition-colors disabled:opacity-30 cursor-pointer"
                        >
                            {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isScanning && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[800] bg-[#0F0F0F]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
                    >
                        <div className="w-full max-w-[400px] flex flex-col items-center">
                            <div className="w-full flex justify-between items-center mb-8 px-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                                    <span className="text-white font-black text-[10px] uppercase tracking-[0.3em]">
                                        Scanner Mundial
                                    </span>
                                </div>

                                <button
                                    onClick={closeScanner}
                                    className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white border-none cursor-pointer transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="w-full aspect-square overflow-hidden rounded-[3.5rem] border-4 border-[#3F3F46] bg-black relative shadow-[0_0_50px_rgba(249,115,22,0.2)]">
                                <div id={scannerId} className={`${scannerStarted ? "opacity-100" : "opacity-0"} transition-opacity duration-300`} />

                                {!scannerStarted && (
                                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-8 bg-black">
                                        {scannerStarting ? (
                                            <>
                                                <Loader2 size={44} className="text-[#F97316] mb-5 animate-spin" />
                                                <p className="text-white font-black text-xs uppercase tracking-[0.25em] leading-relaxed">
                                                    Abriendo cámara
                                                </p>
                                                <p className="text-[#71717A] font-bold text-[10px] uppercase tracking-widest mt-3 leading-relaxed">
                                                    Acepta el permiso del navegador
                                                </p>
                                            </>
                                        ) : cameraError ? (
                                            <>
                                                <AlertCircle size={44} className="text-[#DC2626] mb-5" />
                                                <p className="text-white font-black text-xs uppercase tracking-[0.18em] leading-relaxed">
                                                    {cameraError}
                                                </p>
                                                <button
                                                    onClick={startCamera}
                                                    className="mt-6 px-6 py-4 rounded-2xl bg-[#F97316] text-white border-none cursor-pointer font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 active:scale-95 transition-all"
                                                >
                                                    <RotateCcw size={16} />
                                                    Reintentar
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <div className="w-20 h-20 rounded-[2rem] bg-[#F97316]/10 flex items-center justify-center mb-5">
                                                    <Camera size={42} className="text-[#F97316]" />
                                                </div>
                                                <p className="text-white font-black text-xs uppercase tracking-[0.25em] leading-relaxed">
                                                    Activa la cámara
                                                </p>
                                                <p className="text-[#71717A] font-bold text-[10px] uppercase tracking-widest mt-3 leading-relaxed">
                                                    En iPhone toca el botón para permitir el acceso
                                                </p>
                                                <button
                                                    onClick={startCamera}
                                                    className="mt-6 px-8 py-4 rounded-2xl bg-[#F97316] text-white border-none cursor-pointer font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 active:scale-95 transition-all"
                                                >
                                                    <Camera size={16} />
                                                    Activar cámara
                                                </button>
                                            </>
                                        )}
                                    </div>
                                )}

                                {scannerStarted && (
                                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
                                        <div className="w-52 h-52 border-2 border-[#F97316]/50 rounded-3xl animate-pulse" />
                                        <div className="absolute w-52 h-[2px] bg-[#F97316]/70 shadow-[0_0_15px_#F97316] top-1/2 -translate-y-1/2 animate-[scan_2s_ease-in-out_infinite]" />
                                    </div>
                                )}
                            </div>

                            <p className="text-[#71717A] font-black text-[10px] uppercase tracking-[0.4em] mt-10 text-center">
                                Centra el código QR
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {status.type !== "idle" && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className={`rounded-[2.5rem] p-1 shadow-2xl ${status.type === "success" ? "bg-[#16A34A]" : "bg-[#DC2626]"}`}
                    >
                        <div className="bg-white rounded-[2.3rem] p-6 flex items-center gap-6">
                            <div className={`p-4 rounded-2xl ${status.type === "success" ? "bg-green-50 text-[#16A34A]" : "bg-red-50 text-[#DC2626]"}`}>
                                {status.type === "success" ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />}
                            </div>

                            <div className="flex-1">
                                <h4 className="text-sm font-black text-[#1A1A1A] uppercase italic tracking-tighter">
                                    {status.msg}
                                </h4>

                                {status.data && (
                                    <p className="font-bold text-[10px] text-[#6B7280] mt-1 uppercase tracking-widest">
                                        {status.data.title} <span className="text-[#1A1A1A]">#{status.data.code}</span>
                                    </p>
                                )}
                            </div>

                            <button
                                onClick={() => setStatus({ type: "idle", msg: "" })}
                                className="p-2 text-gray-300 border-none bg-transparent hover:text-[#1A1A1A] transition-colors cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="bg-white rounded-[3rem] border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="p-6 bg-[#F3F4F6] border-b border-[#E5E7EB] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <History size={18} className="text-[#F97316]" />
                        <span className="font-black text-[10px] uppercase tracking-widest text-[#1A1A1A] italic">
                            Historial de Operaciones
                        </span>
                    </div>
                </div>

                <div className="divide-y divide-[#F3F4F6] max-h-[400px] overflow-y-auto">
                    {!claims || claims.length === 0 ? (
                        <div className="p-16 flex flex-col items-center opacity-20">
                            <QrCode size={40} className="text-[#1A1A1A]" />
                            <p className="text-[9px] font-black uppercase mt-4 tracking-widest">
                                Sin registros
                            </p>
                        </div>
                    ) : (
                        claims.map((claim: any) => (
                            <div key={claim.id} className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${claim.redeemed ? "bg-[#FFF7ED] text-[#F97316]" : "bg-[#F3F4F6] text-[#71717A]"}`}>
                                        <Gift size={20} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="font-black text-xs uppercase text-[#1A1A1A] leading-none mb-1 italic truncate max-w-[150px]">
                                            {claim.profiles?.full_name}
                                        </p>

                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="text-[9px] font-bold text-[#6B7280] uppercase tracking-tighter truncate max-w-[120px]">
                                                {claim.rewards_catalog?.title}
                                            </span>

                                            <span className="text-[9px] font-mono font-black text-[#F97316] bg-[#F3F4F6] px-2 py-0.5 rounded leading-none shrink-0">
                                                {claim.code}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-right flex flex-col items-end shrink-0">
                                    <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase mb-1 tracking-tighter ${claim.redeemed ? "bg-[#16A34A]/10 text-[#16A34A]" : "bg-amber-100 text-amber-700"}`}>
                                        {claim.redeemed ? "Validado" : "Pendiente"}
                                    </div>

                                    <p className="text-[9px] font-black text-[#71717A] uppercase leading-none">
                                        {claim.redeemed_at ? new Date(claim.redeemed_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--:--"}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};