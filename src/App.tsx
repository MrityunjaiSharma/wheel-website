import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  FALLBACK_MANIFEST,
  loadCatalog,
  loadManifest,
  type ReleaseManifest,
  type WheelItem,
} from "./data/catalog";
import { FloatingDock } from "./components/FloatingDock";
import { LandingPage } from "./components/LandingPage";
import { Navbar, type Route } from "./components/Navbar";
import { StorePage } from "./components/StorePage";

function getHashRoute(): Route {
  return window.location.hash.startsWith("#/store") ? "store" : "home";
}

export function App() {
  const [route, setRoute] = useState<Route>(() => getHashRoute());
  const [wheels, setWheels] = useState<WheelItem[]>([]);
  const [manifest, setManifest] = useState<ReleaseManifest>(FALLBACK_MANIFEST);
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    loadCatalog().then(setWheels);
    loadManifest().then(setManifest);
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(getHashRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (route === "store") {
        setShowDock(false);
        return;
      }
      const dlEl = document.getElementById("download");
      const nearBottom = dlEl ? dlEl.getBoundingClientRect().top < window.innerHeight * 0.85 : false;
      setShowDock(window.scrollY > 360 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [route]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [route]);

  function navigate(next: Route) {
    window.location.hash = next === "store" ? "#/store" : "#/";
    setRoute(next);
  }

  function handleDownloadClick() {
    if (route !== "home") {
      navigate("home");
      setTimeout(() => {
        document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
      }, 280);
      return;
    }
    document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07080d] text-white">
        <Navbar
          route={route}
          onNavigate={navigate}
          onDownloadClick={handleDownloadClick}
        />

        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}>
          {route === "home" ? (
            <motion.main
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <LandingPage
                wheels={wheels}
                manifest={manifest}
                onOpenStore={() => navigate("store")}
                onDownload={handleDownloadClick}
              />
            </motion.main>
          ) : (
            <motion.main
              key="store"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26 }}
            >
              <StorePage wheels={wheels} />
            </motion.main>
          )}
        </AnimatePresence>

        <FloatingDock
          visible={showDock}
          manifest={manifest}
          onDownload={handleDownloadClick}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
