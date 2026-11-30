import { motion } from "framer-motion";
import { PROCESO } from "@/content";

const Approach = () => (
  <section
    id="proceso"
    data-testid="approach-section"
    className="bg-white text-ink"
  >
    <div className="mx-auto max-w-[1600px] px-5 md:px-10 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-deep font-semibold mb-4">
            Cómo trabajamos
          </p>
          <h2 className="font-anton uppercase text-4xl md:text-6xl leading-[0.9] tracking-tight">
            {PROCESO.titulo}
          </h2>
        </div>
        <p className="max-w-sm text-ink/60 text-base leading-relaxed">
          Un proceso simple y transparente, pensado para que sepas qué pasa con
          tu proyecto en cada momento.
        </p>
      </motion.div>

      <div className="border-t border-ink/15">
        {PROCESO.pasos.map((paso, i) => (
          <motion.div
            key={paso.numero}
            data-testid={`approach-step-${paso.numero}`}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group grid grid-cols-12 items-start gap-4 md:gap-8 py-8 md:py-12 border-b border-ink/15"
          >
            <span className="col-span-3 md:col-span-2 font-anton text-5xl md:text-7xl leading-none text-ink/10 group-hover:text-brand transition-colors duration-300">
              {paso.numero}
            </span>
            <h3 className="col-span-9 md:col-span-4 font-anton uppercase text-2xl md:text-4xl leading-tight pt-1 md:pt-2">
              {paso.titulo}
            </h3>
            <p className="col-span-9 col-start-4 md:col-span-6 md:col-start-auto text-ink/60 text-base md:text-lg leading-relaxed md:pt-3">
              {paso.texto}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Approach;
