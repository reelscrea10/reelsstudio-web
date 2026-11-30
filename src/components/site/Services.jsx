import { motion } from "framer-motion";
import {
  Share2,
  Clapperboard,
  Camera,
  Aperture,
  TrendingUp,
  PenTool,
  ArrowUpRight,
} from "lucide-react";
import { SERVICIOS } from "@/content";

const ICONS = {
  share: Share2,
  clapperboard: Clapperboard,
  camera: Camera,
  aperture: Aperture,
  trending: TrendingUp,
  pentool: PenTool,
};

const Services = () => (
  <section
    id="servicios"
    data-testid="services-section"
    className="mx-auto max-w-[1600px] px-5 md:px-10 py-24 md:py-32"
  >
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand font-medium mb-4">
          Qué hacemos
        </p>
        <h2 className="font-anton uppercase text-4xl md:text-6xl leading-[0.9] tracking-tight">
          Servicios que <br className="hidden md:block" />
          <span className="text-stroke">mueven marcas</span>
        </h2>
      </div>
      <p className="max-w-sm text-white/60 text-base leading-relaxed">
        Seis disciplinas, un solo equipo. Todo lo que tu marca necesita para
        verse, sonar y vender mejor.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
      {SERVICIOS.map((s, i) => {
        const Icon = ICONS[s.icono] || Camera;
        return (
          <motion.article
            key={s.numero}
            data-testid={`service-card-${s.numero}`}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group relative border-b border-r border-white/10 p-8 md:p-10 hover:bg-brand transition-colors duration-300"
          >
            <div className="flex items-start justify-between mb-14 md:mb-20">
              <span className="font-anton text-white/25 text-xl group-hover:text-ink/40 transition-colors duration-300">
                {s.numero}
              </span>
              <Icon
                size={26}
                className="text-brand group-hover:text-ink transition-colors duration-300"
              />
            </div>
            <h3 className="font-anton uppercase text-2xl md:text-[1.7rem] leading-tight mb-4 group-hover:text-ink transition-colors duration-300">
              {s.titulo}
            </h3>
            <p className="text-white/60 text-sm md:text-base leading-relaxed group-hover:text-ink/70 transition-colors duration-300">
              {s.descripcion}
            </p>
            <ArrowUpRight
              size={20}
              className="absolute bottom-8 right-8 text-white/0 group-hover:text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </motion.article>
        );
      })}
    </div>
  </section>
);

export default Services;
