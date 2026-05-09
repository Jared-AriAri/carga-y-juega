import { useEffect, useMemo, useState } from "react";
import { Routes, Route, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Loader2, LockKeyhole, LogIn } from "lucide-react";
import { Navbar } from "./components/gas/Navbar";
import { Hero } from "./components/gas/Hero";
import { Leaderboard } from "./components/gas/Leaderboard";
import { Faq } from "./components/gas/Faq";
import GameCatalog from "./components/gas/GameCatalog";
import Locations from "./components/gas/Locations";
import Footer from "./components/gas/Footer";
import TermsPage from "./components/legal/TermsPage";
import PrivacyPage from "./components/legal/PrivacyPage";
import RulesPage from "./components/legal/RulesPage";
import { ResetPasswordPage } from "./auth/ResetPassword";
import { AuthModal } from "./auth/AuthModal";
import { PlayerExperienceModal } from "./components/player/PlayerExperienceModal";
import { useAuth } from "../context/AuthContext";

export default function App() {
  const location = useLocation();
  const { pathname, hash, search } = location;
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, loading } = useAuth();
  const { scrollYProgress } = useScroll();

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [pendingGameRedirect, setPendingGameRedirect] = useState<string | null>(null);

  const selectedGameId = searchParams.get("gameId") || undefined;

  const cleanGamePath = useMemo(() => {
    return selectedGameId ? `/juegos?gameId=${encodeURIComponent(selectedGameId)}` : "/juegos";
  }, [selectedGameId]);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const offsetPosition = elementRect - bodyRect - offset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
      }, 300);
    } else if (pathname !== "/juegos") {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (pathname !== "/juegos") return;
    if (loading) return;

    if (!user) {
      setPendingGameRedirect(cleanGamePath);
      sessionStorage.setItem("pending_game_redirect", cleanGamePath);
    }
  }, [pathname, loading, user, cleanGamePath]);

  useEffect(() => {
    if (loading || !user) return;

    const savedRedirect = sessionStorage.getItem("pending_game_redirect");
    const targetRedirect = pendingGameRedirect || savedRedirect;

    if (!targetRedirect) return;

    sessionStorage.removeItem("pending_game_redirect");
    setPendingGameRedirect(null);
    setIsAuthOpen(false);

    const currentPath = `${pathname}${search}`;

    if (currentPath !== targetRedirect) {
      navigate(targetRedirect, { replace: true });
    }
  }, [loading, user, pendingGameRedirect, pathname, search, navigate]);

  const handleRequireLogin = () => {
    setPendingGameRedirect(cleanGamePath);
    sessionStorage.setItem("pending_game_redirect", cleanGamePath);
    setIsAuthOpen(true);
  };

  const handleCloseAuth = () => {
    setIsAuthOpen(false);
  };

  const LandingContent = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#F8FAFC]"
    >
      <section id="hero">
        <Hero />
      </section>

      <div className="relative z-10 bg-[#F8FAFC]">
        <section id="juegos" className="bg-[#F8FAFC]">
          <GameCatalog />
        </section>

        <section id="premios" className="bg-[#F8FAFC]">
          <Leaderboard />
        </section>

        <section id="faq" className="bg-[#F8FAFC]">
          <Faq />
        </section>

        <section id="mapa" className="bg-[#0F0F0F]">
          <Locations />
        </section>
      </div>
    </motion.div>
  );

  const GameRouteContent = (
    <>
      {LandingContent}

      {loading && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 backdrop-blur-xl px-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-sm rounded-[2rem] bg-white p-8 shadow-2xl border border-white/20 flex flex-col items-center text-center gap-5"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#F97316]/10 flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-[#F97316]" />
            </div>

            <div className="space-y-2">
              <h2 className="text-[#1A1A1A] text-xl font-black uppercase tracking-tight">
                Validando sesión
              </h2>

              <p className="text-[#6B7280] text-sm font-semibold leading-relaxed">
                Estamos revisando tu acceso antes de iniciar el juego.
              </p>
            </div>
          </motion.div>
        </div>
      )}

      {!loading && !user && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 backdrop-blur-xl px-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md rounded-[2.25rem] bg-white p-8 shadow-2xl border border-white/20 flex flex-col items-center text-center gap-6"
          >
            <div className="w-20 h-20 rounded-[1.8rem] bg-[#F97316]/10 flex items-center justify-center">
              <LockKeyhole className="w-9 h-9 text-[#F97316]" />
            </div>

            <div className="space-y-3">
              <p className="text-[#F97316] text-[10px] font-black uppercase tracking-[0.35em]">
                Acceso requerido
              </p>

              <h2 className="text-[#1A1A1A] text-2xl sm:text-3xl font-black uppercase tracking-tight">
                Inicia sesión para jugar
              </h2>

              <p className="text-[#6B7280] text-sm sm:text-base font-semibold leading-relaxed">
                Para participar y validar tu premio necesitas tener una sesión activa.
              </p>
            </div>

            <div className="w-full flex flex-col gap-3">
              <button
                type="button"
                onClick={handleRequireLogin}
                className="w-full h-14 rounded-2xl bg-[#F97316] text-white font-black text-[11px] uppercase tracking-[0.22em] flex items-center justify-center gap-3 shadow-xl shadow-orange-500/20 active:scale-95 transition-all hover:bg-[#EA580C]"
              >
                <LogIn className="w-4 h-4" />
                Iniciar sesión
              </button>

              <button
                type="button"
                onClick={() => navigate("/", { replace: true })}
                className="w-full h-14 rounded-2xl bg-[#F3F4F6] text-[#1A1A1A] font-black text-[11px] uppercase tracking-[0.22em] active:scale-95 transition-all hover:bg-[#E5E7EB]"
              >
                Volver al inicio
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {!loading && user && (
        <PlayerExperienceModal
          isOpen={true}
          onClose={() => navigate("/")}
          selectedGameId={selectedGameId}
          autoStart={true}
        />
      )}
    </>
  );

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] selection:bg-[#F97316] selection:text-white font-sans scroll-smooth">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 z-[110] origin-left bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] shadow-[0_0_24px_rgba(249,115,22,0.45)]"
        style={{ scaleX }}
      />

      <Navbar />

      <main className="flex flex-col w-full bg-[#F8FAFC]">
        <AnimatePresence mode="wait">
          <Routes location={location} key={`${pathname}${search}`}>
            <Route path="/" element={LandingContent} />

            <Route path="/juegos" element={GameRouteContent} />

            <Route path="/terminos" element={<TermsPage />} />

            <Route path="/privacidad" element={<PrivacyPage />} />

            <Route path="/reglas" element={<RulesPage />} />

            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={handleCloseAuth}
      />
    </div>
  );
}