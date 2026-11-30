import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO, SITE } from "@/content";

const RevealLine = ({ children, delay = 0, className = "" }) => (
  <span className={`block overflow-hidden ${className}`}>
    <motion.span
      className="block"
      initial={{ y: "112%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.span>
  </span>
);

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="inicio"
      data-testid="hero-section"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <img
          src={HERO.imagen}
          alt="Equipo creativo de Reels Studio en producción"
          className="h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="mx-auto w-full max-w-[1600px] px-5 md:px-10 pb-10 md:pb-14 pt-36"
      >
        <RevealLine delay={0.15}>
          <p
            data-testid="hero-eyebrow"
            className="text-xs md:text-sm uppercase tracking-[0.3em] text-brand font-medium mb-6 md:mb-8"
          >
            {HERO.eyebrow}
          </p>
        </RevealLine>

        <h1 className="font-anton uppercase leading-[0.85] tracking-tight text-[15vw] md:text-[11vw] lg:text-[9.5vw]">
          <RevealLine delay={0.3}>{HERO.lineas[0]}</RevealLine>
          <RevealLine delay={0.42}>
            <span className="text-stroke">{HERO.lineas[1]}</span>
          </RevealLine>
          <RevealLine delay={0.54}>
            <span className="text-brand">{HERO.lineas[2]}</span>
          </RevealLine>
        </h1>

        <div className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <RevealLine delay={0.7}>
            <p
              data-testid="hero-description"
              className="max-w-md text-base md:text-lg text-white/75 leading-relaxed"
            >
              {HERO.parrafo}
            </p>
          </RevealLine>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href={HERO.ctaPrimario.href}
              data-testid="hero-cta-primary"
              className="group inline-flex items-center gap-2 bg-brand text-ink font-semibold uppercase tracking-[0.15em] text-xs md:text-sm px-7 py-4 hover:bg-brand-hover transition-colors duration-200 focus-lime"
            >
              {HERO.ctaPrimario.label}
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
            <a
              href={HERO.ctaSecundario.href}
              data-testid="hero-cta-secondary"
              className="inline-flex items-center gap-2 border border-white/30 text-white uppercase tracking-[0.15em] text-xs md:text-sm px-7 py-4 hover:border-brand hover:text-brand transition-colors duration-200 focus-lime"
            >
              {HERO.ctaSecundario.label}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12 md:mt-16 flex items-center justify-between border-t border-white/15 pt-5"
        >
          <p
            data-testid="hero-availability"
            className="text-xs uppercase tracking-[0.25em] text-white/50 flex items-center gap-3"
          >
            <span className="h-2 w-2 rounded-full bg-brand animate-pulse" />
            {SITE.disponibilidad}
          </p>
          <div className="hidden md:flex items-center gap-2 text-white/50 text-xs uppercase tracking-[0.25em]">
            Desliza
            <ArrowDown size={14} className="animate-bounce" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
