import { motion } from "framer-motion";

interface Props {
    children: React.ReactNode;
    variant?: "primary" | "secondary";
    onClick?: () => void;
}

export const GlossButton = ({ children, variant = "primary", onClick }: Props) => {
    const styles = {
        primary: "bg-red-600 text-white shadow-lg shadow-red-900/20",
        secondary: "bg-white text-gray-900 shadow-xl",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`relative px-8 py-4 rounded-2xl font-black flex items-center gap-3 overflow-hidden group transition-all ${styles[variant]}`}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
            <span className="relative z-10 flex items-center gap-2">{children}</span>
        </motion.button>
    );
};