import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    User,
    LogOut,
    Menu,
    X,
    ChevronDown,
    Fuel,
    Gamepad2,
    Trophy,
    MapPin,
    Phone,
    LogIn,
    ShieldCheck,
    Gift,
    Loader2
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { AuthModal } from '../../auth/AuthModal';
import { ProfileModal } from '../../components/profile/ProfileModal';
import { RewardsModal } from '../profile/RewardsModal';
import { PlayerExperienceModal } from '../player/PlayerExperienceModal';
import { AdminActivationsModal } from '../admin/AdminActivationsModal';

const ProfileMenuItem = ({ icon: Icon, label, variant = "default", onClick }: any) => {
    const getVariantStyles = () => {
        switch (variant) {
            case 'danger': return 'text-red-600 hover:bg-red-50';
            case 'admin': return 'text-[#006847] hover:bg-[#006847]/5';
            default: return 'text-gray-700 hover:bg-gray-50';
        }
    };

    const getIconStyles = () => {
        switch (variant) {
            case 'danger': return 'text-red-500';
            case 'admin': return 'text-[#006847]';
            default: return 'text-gray-400';
        }
    };

    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center justify-start gap-3 px-6 py-4 transition-all border-none bg-transparent cursor-pointer focus:outline-none ${getVariantStyles()}`}
        >
            <Icon className={`w-5 h-5 flex-shrink-0 ${getIconStyles()}`} />
            <span className="font-black text-[11px] uppercase tracking-tighter leading-none text-left">
                {label}
            </span>
        </button>
    );
};

export const Navbar = () => {
    const { user, loading, signOut } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [isRewardsModalOpen, setIsRewardsModalOpen] = useState(false);
    const [isGameModalOpen, setIsGameModalOpen] = useState(false);
    const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', href: 'hero', icon: Fuel },
        { name: 'Jugar', type: 'modal', icon: Gamepad2 },
        { name: 'Premios', href: 'premios', icon: Trophy },
        { name: 'Estaciones', href: 'mapa', icon: MapPin },
        { name: 'Contacto', href: 'contacto', icon: Phone },
    ];

    const handleNavigation = (link: any) => {
        setIsMobileMenuOpen(false);
        setIsProfileOpen(false);

        if (link.type === 'modal') {
            if (!user) {
                setIsAuthModalOpen(true);
            } else {
                setIsGameModalOpen(true);
            }
            return;
        }

        if (location.pathname !== '/') {
            navigate(`/#${link.href}`);
            return;
        }

        const element = document.getElementById(link.href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.history.replaceState(null, '', `/#${link.href}`);
        }
    };

    const handleSignOut = async () => {
        setIsProfileOpen(false);
        setIsMobileMenuOpen(false);
        await signOut();
        navigate('/');
    };

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${isScrolled
                ? 'bg-[#006847]/95 backdrop-blur-md py-3 shadow-2xl border-b border-white/10'
                : 'bg-transparent py-6'
                }`}>
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-3 group border-none bg-transparent outline-none p-0 focus:outline-none cursor-pointer"
                    >
                        <div className="bg-white p-1.5 rounded-2xl shadow-xl group-hover:rotate-12 transition-transform duration-300">
                            <img
                                src="/images/logo.jpg"
                                alt="Alcaraz Logo"
                                className="w-12 h-12 rounded-[0.9rem] object-cover"
                            />
                        </div>
                        <div className="flex flex-col text-left">
                            <span className="text-white font-black text-2xl tracking-tighter leading-none uppercase">ALCARAZ</span>
                            <span className="text-[10px] text-white/70 font-bold uppercase tracking-widest leading-none">Activations</span>
                        </div>
                    </button>

                    <div className="hidden lg:flex items-center gap-1 bg-black/10 p-1 rounded-2xl border border-white/5">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavigation(link)}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black text-white/80 hover:text-white hover:bg-white/10 transition-all uppercase tracking-tight border-none bg-transparent cursor-pointer focus:outline-none"
                            >
                                <link.icon className={`w-4 h-4 ${link.type === 'modal' ? 'text-yellow-400 animate-pulse' : 'text-[#EE3D43]'}`} />
                                {link.name}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        {loading ? (
                            <div className="w-10 h-10 flex items-center justify-center">
                                <Loader2 className="w-5 h-5 text-white animate-spin opacity-20" />
                            </div>
                        ) : user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all focus:outline-none cursor-pointer"
                                >
                                    <div className="relative w-10 h-10 rounded-xl overflow-hidden border-2 border-[#EE3D43] bg-white/20 flex items-center justify-center">
                                        {user?.avatar_url ? (
                                            <img src={user.avatar_url} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="text-white w-5 h-5" />
                                        )}
                                    </div>
                                    <div className="hidden md:block text-left">
                                        <p className="text-[11px] font-black text-white uppercase leading-none truncate max-w-[120px]">
                                            {user.full_name || 'Socio'}
                                        </p>
                                    </div>
                                    <ChevronDown className={`w-4 h-4 text-white/70 transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {isProfileOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute right-0 mt-3 w-72 bg-white rounded-[2.8rem] shadow-2xl border border-gray-100 overflow-hidden py-4"
                                        >
                                            <div className="px-2">
                                                <ProfileMenuItem
                                                    icon={User}
                                                    label="Mi Perfil"
                                                    onClick={() => {
                                                        setIsProfileOpen(false);
                                                        setIsProfileModalOpen(true);
                                                    }}
                                                />
                                                <ProfileMenuItem
                                                    icon={Gift}
                                                    label="Mis Premios"
                                                    onClick={() => {
                                                        setIsProfileOpen(false);
                                                        setIsRewardsModalOpen(true);
                                                    }}
                                                />
                                                <ProfileMenuItem
                                                    icon={Gamepad2}
                                                    label="Jugar Ahora"
                                                    onClick={() => {
                                                        setIsProfileOpen(false);
                                                        setIsGameModalOpen(true);
                                                    }}
                                                />

                                                {user.role === 'admin' && (
                                                    <>
                                                        <div className="h-px bg-gray-100 my-2 mx-6" />
                                                        <ProfileMenuItem
                                                            icon={ShieldCheck}
                                                            label="Panel Admin"
                                                            variant="admin"
                                                            onClick={() => {
                                                                setIsProfileOpen(false);
                                                                setIsAdminModalOpen(true);
                                                            }}
                                                        />
                                                    </>
                                                )}

                                                <div className="h-px bg-gray-100 my-2 mx-6" />
                                                <ProfileMenuItem
                                                    icon={LogOut}
                                                    label="Cerrar Sesión"
                                                    variant="danger"
                                                    onClick={handleSignOut}
                                                />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <button
                                onClick={() => setIsAuthModalOpen(true)}
                                className="flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-2xl bg-[#EE3D43] text-white font-black text-[12px] sm:text-sm uppercase tracking-widest hover:bg-red-700 hover:scale-105 transition-all shadow-lg shadow-red-600/20 cursor-pointer border-none focus:outline-none"
                            >
                                <LogIn className="w-4 h-4 sm:w-5 h-5" />
                                Iniciar Sesión
                            </button>
                        )}

                        <button
                            className="lg:hidden p-2 text-white hover:bg-white/10 rounded-xl transition-colors bg-transparent border-none focus:outline-none cursor-pointer"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-[#006847] border-t border-white/10 overflow-hidden shadow-2xl"
                        >
                            <div className="p-6 space-y-2">
                                {navLinks.map((link) => (
                                    <button
                                        key={link.name}
                                        onClick={() => handleNavigation(link)}
                                        className="flex w-full items-center gap-4 py-4 px-4 rounded-2xl font-black text-white hover:bg-white/10 transition-all text-xl border-none bg-transparent text-left focus:outline-none cursor-pointer"
                                    >
                                        <link.icon className="w-6 h-6 text-[#EE3D43]" />
                                        {link.name}
                                    </button>
                                ))}

                                {!user && !loading && (
                                    <button
                                        onClick={() => setIsAuthModalOpen(true)}
                                        className="flex w-full items-center gap-4 py-4 px-4 rounded-2xl font-black text-[#EE3D43] bg-white transition-all text-xl border-none mt-4 focus:outline-none cursor-pointer"
                                    >
                                        <LogIn className="w-6 h-6" />
                                        Iniciar Sesión
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
            />

            <ProfileModal
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
            />

            <RewardsModal
                isOpen={isRewardsModalOpen}
                onClose={() => setIsRewardsModalOpen(false)}
            />

            <PlayerExperienceModal
                isOpen={isGameModalOpen}
                onClose={() => setIsGameModalOpen(false)}
            />

            <AdminActivationsModal
                isOpen={isAdminModalOpen}
                onClose={() => setIsAdminModalOpen(false)}
            />
        </>
    );
};