import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Education({ education = [] }) {
  const { language, t } = useLanguage();
  const items = education.filter((item) => Number(item.is_visible) === 1);

  return (
    <section id="education" className="py-20">
      <div className="section-shell">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-cyber">Education</p>
        <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">{t.sections.education}</h2>

        <div className="mt-10 grid gap-5">
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="glass grid gap-4 rounded-2xl p-5 md:grid-cols-[auto_1fr_auto] md:items-center"
            >
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-iris/[0.15] text-violet-200">
                <GraduationCap size={24} />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {language === "fr" ? item.degree_fr : item.degree_en}
                </h3>
                <p className="mt-1 text-slate-300">
                  {item.school} - {item.city}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {language === "fr" ? item.description_fr : item.description_en}
                </p>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.06] px-3 py-2 text-sm font-bold text-cyber">
                {item.period}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
