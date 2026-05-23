import { motion } from "framer-motion";
import { Languages as LanguagesIcon } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Languages({ languages = [] }) {
  const { language, t } = useLanguage();
  const items = languages.filter((item) => Number(item.is_visible) === 1);

  return (
    <section className="py-20">
      <div className="section-shell">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-cyber">Communication</p>
        <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">{t.sections.languages}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((item, index) => {
            const percentage = Math.max(0, Math.min(100, Number(item.percentage) || 0));
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className="glass rounded-2xl p-5"
              >
                <LanguagesIcon className="text-cyber" size={24} />
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  {language === "fr" ? item.name_fr : item.name_en}
                </h3>
                <p className="mt-2 text-slate-300">{language === "fr" ? item.level_fr : item.level_en}</p>
                <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-cyber to-mint"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
