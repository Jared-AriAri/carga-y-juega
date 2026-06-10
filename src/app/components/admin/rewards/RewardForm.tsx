import React, { useEffect, useRef, useState } from 'react';
import { Upload, Trash2, Percent, Box, Trophy, Circle, AlertCircle, Loader2, CheckCircle2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type RewardFormData = {
    id?: string;
    title: string;
    name: string;
    description: string;
    image_url: string;
    image: string;
    stock: string;
    probability: string;
    duration: string;
    is_active: boolean;
    remove_image?: boolean;
};

const emptyFormData: RewardFormData = {
    title: '',
    name: '',
    description: '',
    image_url: '',
    image: '',
    stock: '',
    probability: '',
    duration: '',
    is_active: true,
    remove_image: false
};

export const RewardForm = ({ editingReward, onSave, onCancel }: any) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [dragActive, setDragActive] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [errors, setErrors] = useState<string[]>([]);
    const [formData, setFormData] = useState<RewardFormData>(emptyFormData);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        if (editingReward) {
            const title = editingReward.title || editingReward.name || '';
            const imageUrl = editingReward.image_url || editingReward.image || '';

            setFormData({
                id: editingReward.id,
                title,
                name: title,
                description: editingReward.description || '',
                image_url: imageUrl,
                image: imageUrl,
                stock: editingReward.stock?.toString() || '',
                probability: editingReward.probability?.toString() || '',
                duration: editingReward.duration?.toString() || '',
                is_active: editingReward.is_active ?? true,
                remove_image: false
            });
        } else {
            setFormData(emptyFormData);
        }
        setIsSuccess(false);
        setIsSubmitting(false);
    }, [editingReward]);

    const handleFile = (file: File) => {
        if (!file.type.startsWith('image/')) {
            setErrors(['El archivo debe ser una imagen']);
            return;
        }
        setImageFile(file);
        const reader = new FileReader();
        reader.onload = (e) => {
            const imageUrl = e.target?.result as string;
            setFormData((prev) => ({ ...prev, image_url: imageUrl, image: imageUrl, remove_image: false }));
        };
        reader.readAsDataURL(file);
    };

    const removeImage = () => {
        setImageFile(null);
        setFormData((prev) => ({ ...prev, image_url: '', image: '', remove_image: true }));
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const validate = () => {
        const newErrors: string[] = [];
        const stockValue = Number(formData.stock);
        const probabilityValue = Number(formData.probability);
        const durationValue = Number(formData.duration);

        if (!formData.title.trim()) newErrors.push('El nombre del premio es obligatorio');
        if (!formData.stock || Number.isNaN(stockValue) || stockValue < 0) newErrors.push('El stock no es válido');
        if (!formData.probability || Number.isNaN(probabilityValue) || probabilityValue <= 0 || probabilityValue > 100) {
            newErrors.push('La probabilidad debe estar entre 0.1 y 100');
        }
        if (!formData.duration || Number.isNaN(durationValue) || durationValue <= 0 || durationValue > 24) {
            newErrors.push('La duración del código debe ser entre 1 y 24 horas');
        }

        setErrors(newErrors);
        return newErrors.length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting || !validate()) return;

        setIsSubmitting(true);
        try {
            const cleanTitle = formData.title.trim();
            const payload = {
                id: formData.id,
                title: cleanTitle,
                name: cleanTitle,
                description: formData.description,
                stock: Number(formData.stock),
                probability: Number(formData.probability),
                duration: Number(formData.duration),
                is_active: formData.is_active,
                remove_image: formData.remove_image,
                image_url: formData.image_url
            };

            const result = await onSave(payload, imageFile);

            if (result?.success) {
                setIsSuccess(true);
                setTimeout(() => onCancel(), 1500);
            }
        } catch (error) {
            setErrors(['Ocurrió un error al guardar. Intenta de nuevo.']);
        } finally {
            setIsSubmitting(false);
        }
    };

    const hasError = (field: string) => errors.some(err => err.toLowerCase().includes(field.toLowerCase()));

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className="bg-white p-6 sm:p-10 rounded-[3rem] border border-[#E5E7EB] shadow-2xl mb-8 relative overflow-hidden"
        >
            <AnimatePresence>
                {isSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="absolute inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center text-[#16A34A]"
                    >
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                            <CheckCircle2 size={80} />
                        </motion.div>
                        <h3 className="text-xl font-black uppercase mt-4 italic tracking-tighter">¡Guardado con éxito!</h3>
                    </motion.div>
                )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="flex flex-col items-center">
                    <input type="file" ref={fileInputRef} onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} className="hidden" accept="image/*" />

                    <motion.div
                        className={`relative w-48 h-48 rounded-[3.5rem] p-1 border-4 transition-colors ${hasError('imagen') ? 'border-[#DC2626]' : 'border-[#F3F4F6]'}`}
                    >
                        <AnimatePresence mode="wait">
                            {formData.image_url || formData.image ? (
                                <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full h-full relative group">
                                    <img src={formData.image_url || formData.image} className="w-full h-full object-cover rounded-[3rem] shadow-inner" alt="Preview" />
                                    <button type="button" onClick={removeImage} className="absolute -top-2 -right-2 bg-[#DC2626] text-white p-2.5 rounded-full shadow-lg hover:scale-110 transition-all">
                                        <Trash2 size={16} />
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="upload"
                                    onClick={() => fileInputRef.current?.click()}
                                    onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                                    onDragLeave={() => setDragActive(false)}
                                    onDrop={(e) => { e.preventDefault(); setDragActive(false); e.dataTransfer.files?.[0] && handleFile(e.dataTransfer.files[0]); }}
                                    className={`w-full h-full rounded-[3rem] border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${dragActive ? 'border-[#F97316] bg-[#FFF7ED] scale-105' : 'border-[#E5E7EB] bg-[#F3F4F6] hover:bg-gray-100'}`}
                                >
                                    <Upload className={dragActive ? 'text-[#F97316]' : 'text-gray-300'} size={32} />
                                    <span className="text-[10px] font-black uppercase text-[#6B7280] mt-2">Sube una imagen</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-[#6B7280] ml-4">Nombre del premio *</label>
                        <div className={`relative transition-all ${hasError('nombre') ? 'scale-[1.02]' : ''}`}>
                            <Trophy className={`absolute left-5 top-1/2 -translate-y-1/2 ${hasError('nombre') ? 'text-[#DC2626]' : 'text-gray-300'}`} size={18} />
                            <input
                                placeholder="Ej. Termo Acero"
                                className={`w-full pl-12 pr-5 py-5 rounded-[1.8rem] border-none text-sm font-bold focus:ring-2 outline-none transition-all ${hasError('nombre') ? 'bg-red-50 ring-[#DC2626]' : 'bg-[#F3F4F6] focus:ring-[#F97316]'}`}
                                value={formData.title}
                                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value, name: e.target.value }))}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-[#6B7280] ml-4">Estado</label>
                        <div className="relative">
                            <Circle className={`absolute left-5 top-1/2 -translate-y-1/2 w-3 h-3 fill-current ${formData.is_active ? 'text-[#16A34A]' : 'text-[#DC2626]'}`} />
                            <select
                                className={`w-full pl-12 pr-5 py-5 rounded-[1.8rem] border-none text-sm font-black focus:ring-2 outline-none appearance-none cursor-pointer ${formData.is_active ? 'bg-green-50 text-[#16A34A] focus:ring-[#16A34A]' : 'bg-red-50 text-[#DC2626] focus:ring-[#DC2626]'}`}
                                value={formData.is_active ? 'true' : 'false'}
                                onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.value === 'true' }))}
                            >
                                <option value="true">PREMIO ACTIVO</option>
                                <option value="false">PREMIO INACTIVO</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-[#6B7280] ml-4">Stock disponible *</label>
                        <div className="relative">
                            <Box className={`absolute left-5 top-1/2 -translate-y-1/2 ${hasError('stock') ? 'text-[#DC2626]' : 'text-gray-300'}`} size={18} />
                            <input
                                type="number"
                                placeholder="Ej. 100"
                                className={`w-full pl-12 pr-5 py-5 rounded-[1.8rem] border-none text-sm font-bold focus:ring-2 outline-none transition-all ${hasError('stock') ? 'bg-red-50 ring-[#DC2626]' : 'bg-[#F3F4F6] focus:ring-[#F97316]'}`}
                                value={formData.stock}
                                onChange={(e) => setFormData(prev => ({ ...prev, stock: e.target.value }))}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-[#6B7280] ml-4">Probabilidad % *</label>
                        <div className="relative">
                            <Percent className={`absolute left-5 top-1/2 -translate-y-1/2 ${hasError('probabilidad') ? 'text-[#DC2626]' : 'text-gray-300'}`} size={18} />
                            <input
                                type="number" step="0.1"
                                placeholder="Ej. 5.0"
                                className={`w-full pl-12 pr-5 py-5 rounded-[1.8rem] border-none text-sm font-bold focus:ring-2 outline-none transition-all ${hasError('probabilidad') ? 'bg-red-50 ring-[#DC2626]' : 'bg-[#F3F4F6] focus:ring-[#F97316]'}`}
                                value={formData.probability}
                                onChange={(e) => setFormData(prev => ({ ...prev, probability: e.target.value }))}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-[#6B7280] ml-4">Vencimiento del código (Horas) *</label>
                        <div className={`relative transition-all ${hasError('duración') ? 'scale-[1.02]' : ''}`}>
                            <Clock className={`absolute left-5 top-1/2 -translate-y-1/2 ${hasError('duración') ? 'text-[#DC2626]' : 'text-gray-300'}`} size={18} />
                            <input
                                type="number"
                                min="1"
                                max="24"
                                placeholder="Ej. 24"
                                className={`w-full pl-12 pr-5 py-5 rounded-[1.8rem] border-none text-sm font-bold focus:ring-2 outline-none transition-all ${hasError('duración') ? 'bg-red-50 ring-[#DC2626]' : 'bg-[#F3F4F6] focus:ring-[#F97316]'}`}
                                value={formData.duration}
                                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                            />
                        </div>
                    </div>

                    <div className="sm:col-span-2 space-y-2">
                        <label className="text-[10px] font-black uppercase text-[#6B7280] ml-4">Descripción del premio</label>
                        <textarea
                            placeholder="Detalles del premio..."
                            className="w-full p-6 rounded-[2rem] border-none bg-[#F3F4F6] text-sm font-bold focus:ring-2 focus:ring-[#F97316] outline-none min-h-[120px] resize-none"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        />
                    </div>
                </div>

                <AnimatePresence>
                    {errors.length > 0 && (
                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-red-50 p-5 rounded-3xl border border-red-100">
                            <div className="space-y-2">
                                {errors.map((err, i) => (
                                    <div key={i} className="flex items-center gap-2 text-[#DC2626] text-[10px] font-black uppercase">
                                        <AlertCircle size={14} /> {err}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <motion.button
                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                        disabled={isSubmitting}
                        type="submit"
                        className={`flex-1 p-6 rounded-[1.8rem] font-black text-[12px] uppercase shadow-xl transition-all border-none flex items-center justify-center gap-3 cursor-pointer ${isSubmitting ? 'bg-[#71717A] shadow-none' : 'bg-gradient-to-r from-[#F97316] to-[#C2410C] text-white shadow-orange-900/20'}`}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="animate-spin" size={18} />
                                Procesando...
                            </>
                        ) : (
                            editingReward ? 'Actualizar Premio' : 'Guardar Premio'
                        )}
                    </motion.button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 p-6 rounded-[1.8rem] font-black text-[12px] uppercase bg-[#F3F4F6] text-[#1A1A1A] border-none cursor-pointer hover:bg-gray-200 transition-all"
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </motion.div>
    );
};