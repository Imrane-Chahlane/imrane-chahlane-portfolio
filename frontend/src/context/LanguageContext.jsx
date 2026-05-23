import { createContext, useContext, useMemo, useState } from "react";

const LanguageContext = createContext(null);

export const dictionary = {
  fr: {
    nav: {
      home: "Accueil",
      about: "Profil",
      skills: "Compétences",
      projects: "Projets",
      education: "Formation",
      certifications: "Certifications",
      contact: "Contact",
      cv: "Télécharger CV",
    },
    hero: {
      eyebrow: "Portfolio IA et génie logiciel",
      title: "Élève ingénieur en Génie Informatique, passionné par l'IA et le développement logiciel",
      ctaProjects: "Voir mes projets",
      ctaContact: "Me contacter",
      available: "Parcours orienté IA, projets et ingénierie logicielle",
    },
    about: {
      label: "À propos",
      title: "Un profil ingénieur construit autour de l'IA appliquée.",
      body:
        "Je suis Imrane Chahlane, élève ingénieur en Génie Informatique à l'ENSA Marrakech. Mon parcours se construit progressivement autour de l'intelligence artificielle, du machine learning, de la computer vision et du développement logiciel. À travers mes projets académiques et personnels, je cherche à transformer des idées techniques en solutions concrètes, tout en renforçant mes compétences en programmation, analyse de données, conception d'applications et résolution de problèmes.",
      qualities: ["Sérieux", "Esprit d'équipe", "Persévérance", "Apprentissage rapide"],
    },
    common: {
      liveData: "Contenu admin",
      fallbackData: "Données de secours",
      viewGithub: "Code",
      viewDemo: "Demo",
      role: "Role",
      result: "Resultat",
      technologies: "Technologies",
      send: "Envoyer",
      sending: "Envoi...",
      name: "Nom",
      email: "Email",
      subject: "Sujet",
      message: "Message",
      success: "Message envoyé avec succès.",
      warning: "Message sauvegardé. Email non envoyé car SMTP n'est pas configuré.",
    },
    sections: {
      skills: "Compétences techniques",
      projects: "Projets sélectionnés",
      education: "Parcours",
      certifications: "Certifications",
      languages: "Langues",
      contact: "Parlons d'un projet, d'une collaboration ou d'une idée IA.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      education: "Education",
      certifications: "Certifications",
      contact: "Contact",
      cv: "Download CV",
    },
    hero: {
      eyebrow: "AI and software engineering portfolio",
      title: "Computer Engineering Student passionate about AI and Software Development",
      ctaProjects: "View projects",
      ctaContact: "Contact me",
      available: "Focused on AI, projects, and software engineering",
    },
    about: {
      label: "About",
      title: "An engineering profile shaped around applied AI.",
      body:
        "I am Imrane Chahlane, a Computer Engineering student at ENSA Marrakech. My journey is progressively shaped around Artificial Intelligence, Machine Learning, Computer Vision, and Software Development. Through academic and personal projects, I aim to turn technical ideas into practical solutions while strengthening my skills in programming, data analysis, application design, and problem-solving.",
      qualities: ["Serious", "Team player", "Persistent", "Fast learner"],
    },
    common: {
      liveData: "Admin content",
      fallbackData: "Fallback data",
      viewGithub: "Code",
      viewDemo: "Demo",
      role: "Role",
      result: "Result",
      technologies: "Technologies",
      send: "Send",
      sending: "Sending...",
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      success: "Message sent successfully.",
      warning: "Message saved. Email was not sent because SMTP is not configured.",
    },
    sections: {
      skills: "Technical skills",
      projects: "Selected projects",
      education: "Education",
      certifications: "Certifications",
      languages: "Languages",
      contact: "Let's talk about a project, a collaboration, or an AI idea.",
    },
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem("portfolio-language") || "fr");

  const value = useMemo(() => {
    const switchLanguage = (nextLanguage) => {
      setLanguage(nextLanguage);
      localStorage.setItem("portfolio-language", nextLanguage);
      document.documentElement.lang = nextLanguage;
    };

    return {
      language,
      setLanguage: switchLanguage,
      t: dictionary[language],
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
