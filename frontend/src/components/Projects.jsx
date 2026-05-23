import { useMemo, useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects({ projects = [] }) {
  const { t } = useLanguage();
  const visibleProjects = projects.filter((project) => Number(project.is_visible) === 1);
  const categories = useMemo(
    () => ["All", ...new Set(visibleProjects.map((project) => project.category).filter(Boolean))],
    [visibleProjects]
  );
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered =
    activeCategory === "All"
      ? visibleProjects
      : visibleProjects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-cyber">Portfolio</p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">{t.sections.projects}</h2>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-md border px-3 py-2 text-sm font-bold transition ${
                  activeCategory === category
                    ? "border-cyber bg-cyber text-ink"
                    : "border-white/10 bg-white/[0.06] text-slate-300 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
