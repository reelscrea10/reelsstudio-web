import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowUpRight, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { CONTACTO, SITE } from "@/content";
import { InstagramIcon, TikTokIcon } from "./SocialIcons";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const initialForm = { nombre: "", email: "", empresa: "", servicio: "", mensaje: "" };

const inputCls =
  "w-full bg-transparent border-b border-white/20 py-4 text-white placeholder:text-white/35 text-base focus:outline-none focus:border-brand transition-colors duration-200";

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      await axios.post("https://formspree.io/f/https://formspree.io/f/mljbyapr", form, {
  headers: { Accept: "application/json" }
});
      toast.success("¡Mensaje enviado! Te contactaremos muy pronto.");
      setForm(initialForm);
    } catch (err) {
      toast.error(
        err.response?.data?.detail
          ? "Revisa los campos e inténtalo de nuevo."
          : "No pudimos enviar tu mensaje. Inténtalo por WhatsApp."
      );
    } finally {
      setSending(false);
    }
  };

  const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMensaje)}`;

  return (
    <section
      id="contacto"
      data-testid="contact-section"
      className="mx-auto max-w-[1600px] px-5 md:px-10 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-brand font-medium mb-6">
            Contacto
          </p>
          <h2 className="font-anton uppercase text-6xl md:text-8xl leading-[0.85] tracking-tight mb-8">
            Hable<span className="text-brand">mos.</span>
          </h2>
          <p className="max-w-md text-white/70 text-base md:text-lg leading-relaxed mb-12">
            {CONTACTO.parrafo}
          </p>

          <div className="space-y-5 mb-12">
            <a
              href={`mailto:${SITE.email}`}
              data-testid="contact-email-link"
              className="flex items-center gap-4 text-white/80 hover:text-brand transition-colors duration-200 focus-lime w-fit"
            >
              <Mail size={18} className="text-brand" />
              <span className="text-base md:text-lg">{SITE.email}</span>
            </a>
            <a
              href={`tel:${SITE.telefono.replace(/\s/g, "")}`}
              data-testid="contact-phone-link"
              className="flex items-center gap-4 text-white/80 hover:text-brand transition-colors duration-200 focus-lime w-fit"
            >
              <Phone size={18} className="text-brand" />
              <span className="text-base md:text-lg">{SITE.telefono}</span>
            </a>
            <p className="flex items-center gap-4 text-white/80">
              <MapPin size={18} className="text-brand" />
              <span className="text-base md:text-lg">{SITE.ubicacion}</span>
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="contact-whatsapp-button"
            className="group inline-flex items-center gap-3 border border-brand text-brand uppercase tracking-[0.15em] text-xs md:text-sm font-semibold px-7 py-4 hover:bg-brand hover:text-ink transition-colors duration-200 focus-lime"
          >
            Escríbenos por WhatsApp
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          <div className="mt-10 flex items-center gap-3">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-instagram-link"
              aria-label={`Instagram de Reels Studio (${SITE.instagramUsuario})`}
              className="h-11 w-11 border border-white/15 flex items-center justify-center text-white/60 hover:border-brand hover:text-brand transition-colors duration-200 focus-lime"
            >
              <InstagramIcon size={19} />
            </a>
            <a
              href={SITE.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-tiktok-link"
              aria-label={`TikTok de Reels Studio (${SITE.tiktokUsuario})`}
              className="h-11 w-11 border border-white/15 flex items-center justify-center text-white/60 hover:border-brand hover:text-brand transition-colors duration-200 focus-lime"
            >
              <TikTokIcon size={19} />
            </a>
            <span className="ml-2 text-xs uppercase tracking-[0.25em] text-white/40">
              Síguenos
            </span>
          </div>
        </motion.div>

        <motion.form
          data-testid="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="bg-surface border border-white/10 p-7 md:p-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-2">
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.25em] text-white/50">
                Nombre *
              </span>
              <input
                data-testid="contact-name-input"
                required
                minLength={2}
                value={form.nombre}
                onChange={set("nombre")}
                placeholder="Tu nombre"
                className={inputCls}
              />
            </label>
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.25em] text-white/50">
                Correo *
              </span>
              <input
                data-testid="contact-email-input"
                required
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="tu@correo.com"
                className={inputCls}
              />
            </label>
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.25em] text-white/50">
                Empresa / marca
              </span>
              <input
                data-testid="contact-company-input"
                value={form.empresa}
                onChange={set("empresa")}
                placeholder="Nombre de tu marca"
                className={inputCls}
              />
            </label>
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.25em] text-white/50">
                Servicio de interés
              </span>
              <select
                data-testid="contact-service-select"
                value={form.servicio}
                onChange={set("servicio")}
                className={`${inputCls} bg-surface cursor-pointer`}
              >
                <option value="" className="bg-ink">
                  Selecciona una opción
                </option>
                {CONTACTO.serviciosOpciones.map((op) => (
                  <option key={op} value={op} className="bg-ink">
                    {op}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block mb-8">
            <span className="text-[11px] uppercase tracking-[0.25em] text-white/50">
              Cuéntanos tu proyecto *
            </span>
            <textarea
              data-testid="contact-message-input"
              required
              minLength={10}
              rows={5}
              value={form.mensaje}
              onChange={set("mensaje")}
              placeholder="Qué quieres crear, fechas, ideas…"
              className={`${inputCls} resize-none`}
            />
          </label>

          <button
            type="submit"
            data-testid="contact-submit-button"
            disabled={sending}
            className="group w-full inline-flex items-center justify-center gap-3 bg-brand text-ink font-semibold uppercase tracking-[0.15em] text-sm px-7 py-5 hover:bg-brand-hover disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 focus-lime"
          >
            {sending ? (
              <>
                Enviando
                <Loader2 size={18} className="animate-spin" />
              </>
            ) : (
              <>
                Enviar mensaje
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </>
            )}
          </button>
          <p className="mt-5 text-center text-xs text-white/40">
            Respondemos en menos de 24 horas hábiles.
          </p>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
