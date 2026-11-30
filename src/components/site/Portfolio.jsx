import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, ArrowUpRight } from "lucide-react";
import { PORTAFOLIO } from "@/content";

const PortfolioCard = ({ item, index }) => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.muted = false;
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <motion.figure
      data-testid={`portfolio-item-${index}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden border border-white/10 aspect-[9/16] max-h-[78vh] w-full mx-auto"
    >
      <video
        ref={videoRef}
        src={item.video}
        preload="metadata"
        loop
        playsInline
        muted
        onClick={togglePlay}
        data-testid={`portfolio-video-${index}`}
        className="absolute inset-0 h-full w-full object-cover cursor-pointer"
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent transition-opacity duration-300 pointer-events-none ${
          playing ? "opacity-0" : "opacity-90"
        }`}
      />

      <button
        onClick={togglePlay}
        data-testid={`portfolio-play-${index}`}
        aria-label={playing ? `Pausar video de ${item.titulo}` : `Reproducir video de ${item.titulo}`}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-16 w-16 rounded-full bg-brand/90 flex items-center justify-center transition-all duration-300 hover:scale-110 focus-lime ${
          playing ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <Play size={22} className="text-ink fill-ink ml-0.5" />
      </button>

      {playing && (
        <button
          onClick={togglePlay}
          data-testid={`portfolio-pause-${index}`}
          aria-label={`Pausar video de ${item.titulo}`}
          className="absolute bottom-5 right-5 h-11 w-11 rounded-full bg-black/60 backdrop-blur flex items-center justify-center text-white hover:text-brand transition-colors duration-200 focus-lime"
        >
          <Pause size={18} />
        </button>
      )}

      <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex items-end justify-between gap-3 pointer-events-none">
        <div className={`transition-opacity duration-300 ${playing ? "opacity-0" : "opacity-100"}`}>
          <p className="text-[11px] uppercase tracking-[0.25em] text-brand mb-1">
            {item.categoria}
          </p>
          <h3 className="font-anton uppercase text-2xl md:text-3xl leading-tight text-white">
            {item.titulo}
          </h3>
        </div>
        <ArrowUpRight
          size={22}
          className="text-white/0 group-hover:text-brand transition-all duration-300 shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </figcaption>
    </motion.figure>
  );
};

const Portfolio = () => (
  <section
    id="trabajo"
    data-testid="portfolio-section"
    className="py-24 md:py-32 border-t border-white/10"
  >
    <div className="mx-auto max-w-[1600px] px-5 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand font-medium mb-4">
            Portafolio
          </p>
          <h2 className="font-anton uppercase text-4xl md:text-6xl leading-[0.9] tracking-tight">
            {PORTAFOLIO.titulo}
          </h2>
        </div>
        <p className="max-w-sm text-white/50 text-sm leading-relaxed">
          {PORTAFOLIO.nota} Toca cualquier video para reproducirlo con sonido.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {PORTAFOLIO.items.map((item, i) => (
          <PortfolioCard key={item.titulo} item={item} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
