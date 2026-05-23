import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Certifications({ certifications = [] }) {
  const { t } = useLanguage();
  const items = certifications.filter((item) => Number(item.is_visible) === 1);

  return (
    <section id="certifications" className="py-20">
      <div className="section-shell">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-cyber">Credentials</p>
        <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">{t.sections.certifications}</h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.24 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="glass rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-mint/[0.15] text-mint">
                  <Award size={23} />
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.06] px-3 py-1.5 text-sm font-bold text-cyber">
                  {item.year}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">{item.name}</h3>
              <p className="mt-2 text-slate-300">{item.organization}</p>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cyber hover:text-white"
                >
                  Credential <ExternalLink size={15} />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
