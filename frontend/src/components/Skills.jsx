import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Skills({ skills = [] }) {
  const { t } = useLanguage();
  const grouped = skills
    .filter((skill) => Number(skill.is_visible) === 1)
    .reduce((acc, skill) => {
      acc[skill.category] = acc[skill.category] || [];
      acc[skill.category].push(skill);
      return acc;
    }, {});

  return (
    <section id="skills" className="py-20">
      <div className="section-shell">
        <SectionTitle eyebrow="Stack" title={t.sections.skills} />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {Object.entries(grouped).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.04 }}
              className="glass rounded-2xl p-5"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyber/[0.12] text-cyber">
                  <Code2 size={20} />
                </span>
                <h3 className="font-display text-xl font-bold text-white">{category}</h3>
              </div>
              <div className="grid gap-4">
                {items.map((skill) => (
                  <SkillMeter key={skill.id} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillMeter({ skill }) {
  const level = Math.max(0, Math.min(100, Number(skill.level) || 0));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-slate-100">{skill.name}</span>
        <span className="rounded bg-white/[0.08] px-2 py-1 text-xs font-bold text-cyber">{level}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-cyber via-mint to-iris"
        />
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="max-w-3xl">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-cyber">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">{title}</h2>
    </div>
  );
}
