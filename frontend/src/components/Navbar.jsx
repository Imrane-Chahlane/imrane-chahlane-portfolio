import { Download, Globe2, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

const navItems = [
  ["home", "home"],
  ["about", "about"],
  ["skills", "skills"],
  ["projects", "projects"],
  ["education", "education"],
  ["certifications", "certifications"],
  ["contact", "contact"],
];

export default function Navbar({ profile }) {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/[0.74] backdrop-blur-xl">
      <nav className="section-shell flex min-h-[72px] items-center justify-between gap-4">
        <a href="#home" className="font-display text-lg font-bold tracking-normal text-white">
          Imrane<span className="text-cyber">.</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map(([key, target]) => (
            <a
              key={key}
              href={`#${target}`}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
            >
              {t.nav[key]}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitch language={language} setLanguage={setLanguage} />
          <a
            href={profile?.cv_url || "#contact"}
            className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-cyber"
            download
          >
            <Download size={16} />
            {t.nav.cv}
          </a>
        </div>

        <button
          type="button"
          aria-label="Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-white lg:hidden"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-ink/[0.96] px-4 py-4 shadow-2xl lg:hidden">
          <div className="section-shell grid gap-2">
            {navItems.map(([key, target]) => (
              <a
                key={key}
                href={`#${target}`}
                onClick={closeMenu}
                className="rounded-md px-3 py-3 text-sm font-semibold text-slate-200 hover:bg-white/[0.08]"
              >
                {t.nav[key]}
              </a>
            ))}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <LanguageSwitch language={language} setLanguage={setLanguage} />
              <a
                href={profile?.cv_url || "#contact"}
                className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-bold text-ink"
                download
              >
                <Download size={16} />
                {t.nav.cv}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function LanguageSwitch({ language, setLanguage }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.06] p-1 text-xs font-bold text-slate-300">
      <Globe2 size={15} className="ml-1 text-cyber" />
      {["fr", "en"].map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLanguage(item)}
          className={`rounded px-2.5 py-1.5 uppercase transition ${
            language === item ? "bg-cyber text-ink" : "hover:bg-white/10 hover:text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
