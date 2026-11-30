import { NAV_LINKS, SITE } from "@/content";
import { LogoMark } from "./Nav";
import { InstagramIcon, TikTokIcon } from "./SocialIcons";

const Footer = () => (
  <footer
    data-testid="site-footer"
    className="border-t border-white/10 bg-ink"
  >
    <div className="mx-auto max-w-[1600px] px-5 md:px-10 pt-16 pb-8">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-16">
        <div>
          <a href="#inicio" className="flex items-center gap-3 mb-5 focus-lime w-fit">
            <LogoMark className="h-14 w-auto" />
          </a>
          <p className="max-w-xs text-white/50 text-sm leading-relaxed mb-6">
            {SITE.descripcion}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-instagram-link"
              aria-label={`Instagram de Reels Studio (${SITE.instagramUsuario})`}
              className="h-10 w-10 border border-white/15 flex items-center justify-center text-white/60 hover:border-brand hover:text-brand transition-colors duration-200 focus-lime"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href={SITE.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-tiktok-link"
              aria-label={`TikTok de Reels Studio (${SITE.tiktokUsuario})`}
              className="h-10 w-10 border border-white/15 flex items-center justify-center text-white/60 hover:border-brand hover:text-brand transition-colors duration-200 focus-lime"
            >
              <TikTokIcon size={18} />
            </a>
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-x-14 gap-y-3" aria-label="Pie de página">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-testid={`footer-link-${link.label.toLowerCase()}`}
              className="text-xs uppercase tracking-[0.2em] text-white/60 hover:text-brand transition-colors duration-200 focus-lime w-fit"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="text-sm text-white/60 space-y-2">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-3">
            Contacto directo
          </p>
          <p>{SITE.email}</p>
          <p>{SITE.telefono}</p>
          <p>{SITE.ubicacion}</p>
        </div>
      </div>

      <p
        data-testid="footer-wordmark"
        aria-hidden="true"
        className="font-anton uppercase text-stroke-faint text-[16.5vw] leading-[0.8] text-center select-none -mb-2 md:-mb-4"
      >
        Reels Studio
      </p>

      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
        <p>© {new Date().getFullYear()} Reels Studio. Todos los derechos reservados.</p>
        <p>
          Hecho en El Salvador <span className="text-brand">✳</span> Con estándar internacional
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
