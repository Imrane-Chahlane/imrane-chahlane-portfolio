import { useEffect, useMemo, useState } from "react";
import { api } from "../api/api.js";
import About from "../components/About.jsx";
import Certifications from "../components/Certifications.jsx";
import Contact from "../components/Contact.jsx";
import Education from "../components/Education.jsx";
import Footer from "../components/Footer.jsx";
import Hero from "../components/Hero.jsx";
import Languages from "../components/Languages.jsx";
import Navbar from "../components/Navbar.jsx";
import Projects from "../components/Projects.jsx";
import Skills from "../components/Skills.jsx";
import {
  fallbackCertifications,
  fallbackEducation,
  fallbackLanguages,
  fallbackProfile,
  fallbackProjects,
  fallbackSkills,
} from "../data/fallbackContent.js";

export default function Home() {
  const [content, setContent] = useState({
    profile: fallbackProfile,
    projects: fallbackProjects,
    skills: fallbackSkills,
    education: fallbackEducation,
    certifications: fallbackCertifications,
    languages: fallbackLanguages,
    source: "fallback",
  });

  useEffect(() => {
    let mounted = true;

    async function loadContent() {
      try {
        const [profile, projects, skills, education, certifications, languages] = await Promise.all([
          api.getProfile(),
          api.getProjects(),
          api.getSkills(),
          api.getEducation(),
          api.getCertifications(),
          api.getLanguages(),
        ]);

        if (!mounted) return;

        setContent({
          profile: { ...fallbackProfile, ...(profile.data || {}) },
          projects: projects.data?.length ? projects.data : fallbackProjects,
          skills: skills.data?.length ? skills.data : fallbackSkills,
          education: education.data?.length ? education.data : fallbackEducation,
          certifications: certifications.data?.length ? certifications.data : fallbackCertifications,
          languages: languages.data?.length ? languages.data : fallbackLanguages,
          source: "api",
        });
      } catch {
        if (mounted) {
          setContent((current) => ({ ...current, source: "fallback" }));
        }
      }
    }

    loadContent();

    return () => {
      mounted = false;
    };
  }, []);

  const profile = useMemo(() => ({ ...fallbackProfile, ...content.profile }), [content.profile]);

  return (
    <div className="min-h-screen text-slate-100">
      <Navbar profile={profile} />
      <main>
        <Hero profile={profile} />
        <About />
        <Skills skills={content.skills} />
        <Projects projects={content.projects} />
        <Education education={content.education} />
        <Certifications certifications={content.certifications} />
        <Languages languages={content.languages} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
      <div className="fixed bottom-4 right-4 z-40 hidden rounded-md border border-white/10 bg-ink/80 px-3 py-2 text-xs font-bold text-slate-300 backdrop-blur md:block">
        {content.source === "api" ? "Contenu admin" : "Mode secours"}
      </div>
    </div>
  );
}
