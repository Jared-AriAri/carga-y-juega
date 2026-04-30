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
    Loader2,
    HelpCircle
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
            case 'danger':
                return 'text-red-600 hover:bg-red-50';
            case 'admin':
                return 'text-[#F97316] hover:bg-[#F97316]/5';
            default:
                return 'text-[#1A1A1A] hover:bg-gray-50';
        }
    };

    const getIconStyles = () => {
        switch (variant) {
            case 'danger':
                return 'text-red-500';
            case 'admin':
                return 'text-[#F97316]';
            default:
                return 'text-gray-400';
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
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', href: 'hero', icon: Fuel },
        { name: 'Juegos', href: 'juegos', icon: Gamepad2 },
        { name: 'Premios', href: 'premios', icon: Trophy },
        { name: 'FAQ', href: 'faq', icon: HelpCircle },
        { name: 'Estación', href: 'mapa', icon: MapPin },
        { name: 'Contacto', href: 'contacto', icon: Phone },
    ];

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);

        if (!element) return;

        const offset = 96;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });

        window.history.replaceState(null, '', `/#${id}`);
    };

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

            setTimeout(() => {
                scrollToSection(link.href);
            }, 450);

            return;
        }

        setTimeout(() => {
            scrollToSection(link.href);
        }, 180);
    };

    const handleLogoClick = () => {
        setIsMobileMenuOpen(false);
        setIsProfileOpen(false);

        if (location.pathname !== '/') {
            navigate('/');
            return;
        }

        scrollToSection('hero');
    };

    const handleSignOut = async () => {
        setIsProfileOpen(false);
        setIsMobileMenuOpen(false);
        await signOut();
        navigate('/');
    };

    const getRoleStyles = () => {
        if (user?.role === 'admin') return 'border-[#F97316] shadow-lg shadow-orange-500/20';
        if (user?.role === 'despachador') return 'border-amber-400 shadow-lg shadow-amber-500/20';
        return 'border-white/10';
    };

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled
                ? 'bg-white/95 backdrop-blur-md py-3 shadow-lg border-b border-gray-100'
                : 'bg-transparent py-4 md:py-6'
                }`}>
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <div className="flex items-center lg:order-1">
                        <img
                            src="/images/logo.jpg"
                            alt="Servicio Mundial"
                            className="h-12 md:h-18 w-auto cursor-pointer transition-transform hover:scale-105"
                            onClick={handleLogoClick}
                        />
                    </div>

                    <div className="flex items-center lg:order-3">
                        {loading ? (
                            <div className="w-10 h-10 flex items-center justify-center">
                                <Loader2 className="w-5 h-5 text-[#F97316] animate-spin opacity-20" />
                            </div>
                        ) : user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-3 p-1.5 pr-2 md:pr-4 rounded-2xl bg-[#1A1A1A] border border-white/10 hover:bg-[#262626] transition-all focus:outline-none cursor-pointer"
                                >
                                    <div className={`relative w-10 h-10 rounded-xl overflow-hidden border-2 flex items-center justify-center transition-colors ${getRoleStyles()}`}>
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

                                    <ChevronDown className={`w-4 h-4 text-white/50 transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {isProfileOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute left-0 lg:left-auto lg:right-0 mt-3 w-72 bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden py-4"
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

                                                {(user.role === 'admin' || user.role === 'despachador') && (
                                                    <>
                                                        <div className="h-px bg-gray-100 my-2 mx-6" />

                                                        <ProfileMenuItem
                                                            icon={ShieldCheck}
                                                            label={user.role === 'admin' ? "Panel Maestro" : "Módulo Despacho"}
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
                                className="flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-2xl bg-[#1A1A1A] text-white font-black text-[10px] sm:text-sm uppercase tracking-widest hover:bg-[#F97316] transition-all shadow-lg shadow-black/10 cursor-pointer border-none focus:outline-none"
                            >
                                <LogIn className="w-4 h-4" />
                                <span className="hidden xs:inline">Iniciar Sesión</span>
                                <span className="xs:hidden">Entrar</span>
                            </button>
                        )}
                    </div>

                    <div className="hidden lg:flex lg:order-2 items-center gap-1 bg-[#1A1A1A] p-1.5 rounded-2xl border border-white/10 shadow-xl">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavigation(link)}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black text-white/80 hover:text-white hover:bg-white/10 transition-all uppercase tracking-tight border-none bg-transparent cursor-pointer focus:outline-none"
                            >
                                <link.icon className="w-4 h-4 text-[#F97316]" />
                                {link.name}
                            </button>
                        ))}
                    </div>

                    <button
                        className="lg:hidden p-2 text-[#1A1A1A] hover:bg-gray-100 rounded-xl transition-colors bg-transparent border-none focus:outline-none cursor-pointer"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl"
                        >
                            <div className="p-6 space-y-2">
                                {navLinks.map((link) => (
                                    <button
                                        key={link.name}
                                        onClick={() => handleNavigation(link)}
                                        className="flex w-full items-center gap-4 py-4 px-4 rounded-2xl font-black text-[#1A1A1A] hover:bg-gray-50 transition-all text-xl border-none bg-transparent text-left focus:outline-none cursor-pointer"
                                    >
                                        <link.icon className="w-6 h-6 text-[#F97316]" />
                                        {link.name}
                                    </button>
                                ))}

                                {!user && !loading && (
                                    <button
                                        onClick={() => {
                                            setIsMobileMenuOpen(false);
                                            setIsAuthModalOpen(true);
                                        }}
                                        className="flex w-full items-center gap-4 py-4 px-4 rounded-2xl font-black text-white bg-[#1A1A1A] transition-all text-xl border-none mt-4 focus:outline-none cursor-pointer"
                                    >
                                        <LogIn className="w-6 h-6 text-[#F97316]" />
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