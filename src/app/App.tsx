import { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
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
import { PlayerExperienceModal } from "./components/player/PlayerExperienceModal";

export default function App() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { scrollYProgress } = useScroll();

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

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] selection:bg-[#F97316] selection:text-white font-sans scroll-smooth">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 z-[110] origin-left bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] shadow-[0_0_24px_rgba(249,115,22,0.45)]"
        style={{ scaleX }}
      />

      <Navbar />

      <main className="flex flex-col w-full bg-[#F8FAFC]">
        <AnimatePresence mode="wait">
          <Routes location={pathname} key={pathname}>
            <Route path="/" element={LandingContent} />

            <Route
              path="/juegos"
              element={
                <>
                  {LandingContent}
                  <PlayerExperienceModal
                    isOpen={true}
                    onClose={() => navigate("/")}
                    selectedGameId={searchParams.get("gameId") || undefined}
                    autoStart={true}
                  />
                </>
              }
            />

            <Route path="/terminos" element={<TermsPage />} />
            <Route path="/privacidad" element={<PrivacyPage />} />
            <Route path="/reglas" element={<RulesPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}