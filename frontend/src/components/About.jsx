import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-cyber">{t.about.label}</p>
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">{t.about.title}</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass rounded-2xl p-6 md:p-8"
        >
          <p className="text-lg leading-8 text-slate-300">{t.about.body}</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {t.about.qualities.map((quality) => (
              <div key={quality} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-4">
                <Sparkles size={18} className="text-mint" />
                <span className="font-semibold text-white">{quality}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
