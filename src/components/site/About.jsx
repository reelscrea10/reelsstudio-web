import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ESTUDIO } from "@/content";

const About = () => {
  const imgRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="estudio"
      data-testid="about-section"
      className="bg-brand-deep border-y border-white/10"
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.3em] text-brand font-medium mb-6"
          >
            El estudio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-anton uppercase text-4xl md:text-6xl leading-[0.9] tracking-tight mb-10"
          >
            {ESTUDIO.tituloA}
            <br />
            <span className="text-brand">{ESTUDIO.tituloB}</span>
          </motion.h2>

          {ESTUDIO.parrafos.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="max-w-xl text-base md:text-lg text-white/70 leading-relaxed mb-6"
            >
              {p}
            </motion.p>
          ))}

          <div className="mt-12 border-t border-white/10">
            {ESTUDIO.principios.map((pr, i) => (
              <motion.div
                key={pr.titulo}
                data-testid={`about-principle-${i}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8 py-5 border-b border-white/10 group"
              >
                <span className="font-anton uppercase text-xl md:text-2xl w-40 shrink-0 group-hover:text-brand transition-colors duration-200">
                  {pr.titulo}
                </span>
                <span className="text-white/60 text-sm md:text-base">
                  {pr.texto}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 lg:pl-10 flex items-start">
          <motion.figure
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full lg:mt-24"
          >
            <div
              ref={imgRef}
              className="relative overflow-hidden border border-white/10 aspect-[4/5]"
            >
              <motion.img
                style={{ y }}
                src={ESTUDIO.imagen}
                alt="Cámara de video del estudio sobre fondo blanco"
                loading="lazy"
                className="h-[116%] w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/40">
              <span>Detrás de cámaras</span>
              <span className="text-brand">RS®</span>
            </figcaption>
            <div className="absolute -top-4 -right-4 bg-brand text-ink font-anton uppercase text-sm px-4 py-2 rotate-3">
              Hecho en SV
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
};

export default About;
