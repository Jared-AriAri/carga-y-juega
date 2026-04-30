import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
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

export default function App() {
  const { pathname, hash } = useLocation();
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const offsetPosition = elementRect - bodyRect - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 300);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="relative min-h-screen bg-white selection:bg-[#F97316] selection:text-white font-sans scroll-smooth">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-[#F97316] z-[110] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      <main className="flex flex-col w-full">
        <AnimatePresence mode="wait">
          <Routes location={pathname} key={pathname}>
            <Route
              path="/"
              element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <section id="hero">
                    <Hero />
                  </section>
                  <div className="relative z-10 bg-white">
                    <section id="juegos">
                      <GameCatalog />
                    </section>
                    <section id="premios">
                      <Leaderboard />
                    </section>
                    <section id="faq">
                      <Faq />
                    </section>
                    <section id="mapa">
                      <Locations />
                    </section>
                  </div>
                </motion.div>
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