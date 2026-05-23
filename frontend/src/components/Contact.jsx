import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";
import ContactForm from "./ContactForm.jsx";

export default function Contact({ profile }) {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-cyber">Contact</p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">{t.sections.contact}</h2>
          <div className="mt-8 grid gap-3">
            <ContactLine icon={<Mail size={18} />} label={profile.email} href={`mailto:${profile.email}`} />
            <ContactLine icon={<Phone size={18} />} label={profile.phone} href={`tel:${profile.phone}`} />
            <ContactLine icon={<MapPin size={18} />} label={`${profile.city}, ${profile.country}`} />
            <ContactLine icon={<Github size={18} />} label="GitHub" href={profile.github_url} />
            <ContactLine icon={<Linkedin size={18} />} label="LinkedIn" href={profile.linkedin_url} />
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function ContactLine({ icon, label, href }) {
  const content = (
    <span className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-4 font-semibold text-slate-200 transition hover:border-cyber/[0.35] hover:text-white">
      <span className="text-cyber">{icon}</span>
      {label}
    </span>
  );

  if (!href) return content;

  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  );
}
