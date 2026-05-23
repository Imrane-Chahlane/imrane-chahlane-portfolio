import { motion } from "framer-motion";
import { ExternalLink, Github, Layers3 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function ProjectCard({ project, index = 0 }) {
  const { language, t } = useLanguage();
  const title = language === "fr" ? project.title_fr : project.title_en;
  const type = language === "fr" ? project.type_fr : project.type_en;
  const description = language === "fr" ? project.description_fr : project.description_en;
  const role = language === "fr" ? project.role_fr : project.role_en;
  const result = language === "fr" ? project.result_fr : project.result_en;
  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : String(project.technologies || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.58, delay: index * 0.04 }}
      className="group glass flex h-full flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-cyber/[0.35] hover:shadow-glow"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
        {project.image_url ? (
          <img src={project.image_url} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <ProjectVisual title={title} category={project.category} />
        )}
        <div className="absolute left-4 top-4 rounded-md border border-white/[0.12] bg-ink/75 px-3 py-1.5 text-xs font-bold text-cyber backdrop-blur">
          {project.category}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-mint">{type}</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">{title}</h3>
          </div>
          <Layers3 className="mt-1 shrink-0 text-slate-500 transition group-hover:text-cyber" size={22} />
        </div>

        <p className="text-sm leading-6 text-slate-300">{description}</p>

        <div className="mt-5 grid gap-3 text-sm">
          <InfoBlock label={t.common.role} value={role} />
          <InfoBlock label={t.common.result} value={result} />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span key={tech} className="rounded bg-white/[0.08] px-2.5 py-1 text-xs font-semibold text-slate-200">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-6">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <Github size={16} />
              {t.common.viewGithub}
            </a>
          )}
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-cyber px-3 py-2 text-sm font-bold text-ink transition hover:bg-white"
            >
              <ExternalLink size={16} />
              {t.common.viewDemo}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function InfoBlock({ label, value }) {
  if (!value) return null;

  return (
    <div className="rounded-lg border border-white/[0.08] bg-white/[0.035] p-3">
      <div className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{label}</div>
      <p className="leading-6 text-slate-300">{value}</p>
    </div>
  );
}

function ProjectVisual({ title, category }) {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#08111f,#0f2f4f_45%,#27174d)]">
      <div className="absolute inset-0 bg-panel-grid bg-[length:28px_28px] opacity-30" />
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyber via-mint to-coral" />
      <div className="relative w-[78%] rounded-xl border border-white/[0.15] bg-white/10 p-5 backdrop-blur">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyber">{category}</p>
        <p className="mt-3 font-display text-2xl font-bold text-white">{title}</p>
        <div className="mt-5 grid grid-cols-5 gap-2">
          {Array.from({ length: 15 }).map((_, index) => (
            <span
              key={index}
              className={`h-2 rounded-full ${index % 4 === 0 ? "bg-cyber" : index % 3 === 0 ? "bg-mint" : "bg-white/[0.18]"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
