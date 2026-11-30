import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/content";

export const LogoMark = ({ className = "h-9 w-auto" }) => (
  <img
    src="/reels-logo.png"
    alt="Reels Studio"
    className={`${className} object-contain`}
    draggable="false"
  />
);

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        data-testid="site-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding] duration-300 ${
          scrolled
            ? "bg-ink/90 backdrop-blur-md border-b border-white/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1600px] flex items-center justify-between px-5 md:px-10 py-4">
          <a
            href="#inicio"
            data-testid="nav-logo"
            className="flex items-center gap-3 focus-lime"
            onClick={() => setOpen(false)}
          >
            <LogoMark className="h-10 md:h-12 w-auto" />
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
                className="text-xs uppercase tracking-[0.2em] font-medium text-white/70 hover:text-brand transition-colors duration-200 focus-lime"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              data-testid="nav-cta-button"
              className="text-xs uppercase tracking-[0.2em] font-semibold bg-brand text-ink px-5 py-3 hover:bg-brand-hover transition-colors duration-200 focus-lime"
            >
              Cotizar proyecto
            </a>
          </nav>

          <button
            data-testid="nav-mobile-toggle"
            className="lg:hidden p-2 text-white focus-lime"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="nav-mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-ink pt-24 px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Menú móvil">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  data-testid={`nav-mobile-link-${link.label.toLowerCase()}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => setOpen(false)}
                  className="font-anton uppercase text-4xl py-3 border-b border-white/10 text-white hover:text-brand transition-colors duration-200"
                >
                  {link.label}
                </motion.a>
              ))}
              <p className="mt-8 text-white/50 text-sm">{SITE.email}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
