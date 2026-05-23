import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Download, Github, Linkedin, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Hero({ profile }) {
  const { language, t } = useLanguage();
  const title = language === "fr" ? profile.title_fr : profile.title_en;
  const description = language === "fr" ? profile.description_fr : profile.description_en;

  return (
    <section id="home" className="relative isolate overflow-hidden pt-28 md:pt-32">
      <div className="ai-grid absolute inset-0 -z-10 opacity-80" />
      <div className="section-shell grid min-h-[calc(92vh-72px)] items-center gap-12 pb-14 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-cyber/30 bg-cyber/10 px-3 py-2 text-sm font-semibold text-cyber">
            <BrainCircuit size={17} />
            {t.hero.eyebrow}
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.04] text-white sm:text-6xl">
            {profile.full_name}
          </h1>
          <p className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight text-gradient sm:text-4xl lg:text-5xl">
            {title}
          </p>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.06] px-3 py-2">
              <MapPin size={16} className="text-mint" />
              {profile.city}, {profile.country}
            </span>
            <span className="rounded-md border border-white/10 bg-white/[0.06] px-3 py-2">{t.hero.available}</span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={profile.cv_url || "#contact"}
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-1 hover:bg-cyber hover:shadow-glow"
              download
            >
              <Download size={18} />
              {t.nav.cv}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md border border-cyber/40 bg-cyber/10 px-5 py-3 text-sm font-bold text-cyber transition hover:-translate-y-1 hover:bg-cyber hover:text-ink"
            >
              {t.hero.ctaProjects}
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              {t.hero.ctaContact}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <SocialLink href={profile.github_url} label="GitHub" icon={<Github size={19} />} />
            <SocialLink href={profile.linkedin_url} label="LinkedIn" icon={<Linkedin size={19} />} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[460px]"
        >
          <div className="glass relative overflow-hidden rounded-[28px] p-5 shadow-violet">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyber via-iris to-coral" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
              {profile.profile_photo_url ? (
                <img
                  src={profile.profile_photo_url}
                  alt={profile.full_name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProfilePlaceholder name={profile.full_name} />
              )}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                ["AI", "Focus"],
                ["5", "Projects"],
                ["ENSA", "Marrakech"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.06] p-3">
                  <div className="font-display text-xl font-bold text-white">{value}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProfilePlaceholder({ name }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#061626,#102c4a_44%,#261750_100%)]">
      <div className="absolute inset-0 bg-panel-grid bg-[length:32px_32px] opacity-35" />
      <motion.div
        className="absolute h-40 w-40 rounded-full border border-cyber/[0.45]"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
      />
      <motion.div
        className="absolute h-64 w-64 rounded-full border border-iris/30"
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
      />
      <div className="relative grid h-32 w-32 place-items-center rounded-2xl border border-white/20 bg-white/10 font-display text-5xl font-bold text-white shadow-glow">
        {initials}
      </div>
    </div>
  );
}

function SocialLink({ href, label, icon }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/[0.06] text-slate-200 transition hover:-translate-y-1 hover:border-cyber/50 hover:text-cyber"
      aria-label={label}
      title={label}
    >
      {icon}
    </a>
  );
}
