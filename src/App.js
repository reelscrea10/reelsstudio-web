import { useEffect } from "react";
import "@/App.css";
import Lenis from "lenis";
import Marquee from "react-fast-marquee";
import { Toaster } from "@/components/ui/sonner";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import About from "@/components/site/About";
import Portfolio from "@/components/site/Portfolio";
import Approach from "@/components/site/Approach";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import { MARQUEE_ITEMS } from "@/content";

const MarqueeRibbon = () => (
  <div
    data-testid="marquee-ribbon"
    className="border-y border-white/10 bg-ink py-5 overflow-hidden"
  >
    <Marquee speed={35} gradient={false} pauseOnHover>
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="font-anton uppercase text-4xl md:text-6xl text-stroke tracking-wide px-6 leading-none">
            {item}
          </span>
          <span className="text-brand text-2xl md:text-4xl px-2">✳</span>
        </span>
      ))}
    </Marquee>
  </div>
);

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, anchors: true });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="App bg-ink text-white font-rethink">
      <Nav />
      <main>
        <Hero />
        <MarqueeRibbon />
        <Services />
        <About />
        <Portfolio />
        <Approach />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
      <Toaster position="bottom-center" theme="dark" />
    </div>
  );
}

export default App;
