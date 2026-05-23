export const fallbackProfile = {
  id: 1,
  full_name: "Imrane Chahlane",
  title_fr: "Élève ingénieur en Génie Informatique, passionné par l'IA et le développement logiciel",
  title_en: "Computer Engineering Student passionate about AI and Software Development",
  description_fr:
    "Je suis Imrane Chahlane, élève ingénieur en Génie Informatique à l'ENSA Marrakech. Passionné par l'intelligence artificielle, le machine learning, la computer vision et le développement logiciel, je construis progressivement mon parcours autour de projets concrets qui combinent technologie, créativité et résolution de problèmes. Ce portfolio présente mon évolution, mes compétences, mes projets et les expériences qui façonnent mon profil d'ingénieur.",
  description_en:
    "I am Imrane Chahlane, a Computer Engineering student at ENSA Marrakech. Passionate about Artificial Intelligence, Machine Learning, Computer Vision, and Software Development, I am progressively building my career through practical projects that combine technology, creativity, and problem-solving. This portfolio showcases my journey, skills, projects, and the experiences shaping my engineering profile.",
  city: "Marrakech",
  country: "Maroc",
  email: "imranechahlane@gmail.com",
  phone: "0767467419",
  github_url: "https://github.com/Imrane-Chahlane",
  linkedin_url: "https://www.linkedin.com/in/imrane-chahlane",
  profile_photo_url: "",
  cv_url: "",
};

export const fallbackSkills = [
  { id: 1, name: "Python", category: "Programming Languages", level: 80, is_visible: 1 },
  { id: 2, name: "C", category: "Programming Languages", level: 65, is_visible: 1 },
  { id: 3, name: "C++", category: "Programming Languages", level: 60, is_visible: 1 },
  { id: 4, name: "PHP", category: "Backend / Web", level: 70, is_visible: 1 },
  { id: 5, name: "JavaScript", category: "Backend / Web", level: 65, is_visible: 1 },
  { id: 6, name: "SQL", category: "Databases", level: 70, is_visible: 1 },
  { id: 7, name: "Machine Learning", category: "AI / Data Science", level: 70, is_visible: 1 },
  { id: 8, name: "Computer Vision", category: "AI / Data Science", level: 65, is_visible: 1 },
  { id: 9, name: "NumPy / Pandas", category: "AI / Data Science", level: 70, is_visible: 1 },
  { id: 10, name: "Scikit-learn", category: "AI / Data Science", level: 68, is_visible: 1 },
  { id: 11, name: "MySQL", category: "Databases", level: 70, is_visible: 1 },
  { id: 12, name: "MongoDB", category: "Databases", level: 55, is_visible: 1 },
  { id: 13, name: "Git / GitHub", category: "Tools", level: 72, is_visible: 1 },
  { id: 14, name: "Docker", category: "DevOps / Deployment", level: 50, is_visible: 1 },
  { id: 15, name: "Unity", category: "Game Development", level: 60, is_visible: 1 },
];

export const fallbackProjects = [
  {
    id: 1,
    title_fr: "StoreEye Cup",
    title_en: "StoreEye Cup",
    type_fr: "Projet personnel",
    type_en: "Personal project",
    category: "Computer Vision / AI",
    description_fr:
      "Projet de computer vision base sur l'analyse d'images capturees dans un cafe avec un Raspberry Pi place pres du comptoir.",
    description_en:
      "Computer vision project based on image analysis captured in a cafe using a Raspberry Pi placed near the counter.",
    role_fr:
      "Annotation des images, preparation des donnees pour l'entrainement, suivi du developpement et accompagnement technique.",
    role_en: "Image annotation, training-data preparation, development tracking and technical support.",
    result_fr:
      "Systeme intelligent visant a reconnaitre les types de cafes et produire un rapport statistique journalier.",
    result_en: "Smart system designed to recognize coffee types and generate a daily statistical report.",
    technologies: ["YOLOv11", "Computer Vision", "Raspberry Pi", "Python"],
    image_url: "",
    github_url: "",
    demo_url: "",
    is_visible: 1,
  },
  {
    id: 2,
    title_fr: "House Price Prediction",
    title_en: "House Price Prediction",
    type_fr: "Projet personnel",
    type_en: "Personal project",
    category: "Machine Learning",
    description_fr:
      "Projet de machine learning visant a predire le prix des maisons a partir de caracteristiques immobilieres.",
    description_en: "Machine learning project predicting house prices from real-estate features.",
    role_fr: "Traitement des donnees, analyse, entrainement du modele et evaluation des performances.",
    role_en: "Data processing, analysis, model training and performance evaluation.",
    result_fr: "Modele capable d'estimer le prix d'une maison a partir de ses caracteristiques principales.",
    result_en: "Model able to estimate a house price from its main characteristics.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    image_url: "",
    github_url: "",
    demo_url: "",
    is_visible: 1,
  },
  {
    id: 3,
    title_fr: "GuardLM",
    title_en: "GuardLM",
    type_fr: "Projet d'equipe - Hackathon",
    type_en: "Team project - Hackathon",
    category: "LLM Security / AI",
    description_fr:
      "Service visant a renforcer la securite des chatbots et applications IA contre les attaques par injection de prompts.",
    description_en:
      "Service designed to improve chatbot and AI application security against prompt injection attacks.",
    role_fr: "Developpement du service de detection, conception de la logique et integration web.",
    role_en: "Detection service development, logic design and web integration.",
    result_fr: "Site web proposant un service de protection contre les injections de prompts.",
    result_en: "Web platform offering a protection service against prompt injections.",
    technologies: ["LLM", "Python", "NLP", "Prompt classification", "Web"],
    image_url: "",
    github_url: "",
    demo_url: "",
    is_visible: 1,
  },
  {
    id: 4,
    title_fr: "Prediction des maladies cardiaques",
    title_en: "Heart Disease Prediction",
    type_fr: "Projet academique",
    type_en: "Academic project",
    category: "Machine Learning / Healthcare AI",
    description_fr:
      "Application web intelligente pour extraire des informations medicales, repondre a des questions et predire un risque cardiaque.",
    description_en:
      "Intelligent web application for extracting medical information, answering questions and predicting heart disease risk.",
    role_fr: "Preparation des donnees, entrainement du modele de classification et integration.",
    role_en: "Data preparation, classification model training and integration.",
    result_fr: "Application web avec prediction, extraction d'informations medicales et chatbot.",
    result_en: "Web application with prediction, medical information extraction and chatbot services.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Web"],
    image_url: "",
    github_url: "",
    demo_url: "",
    is_visible: 1,
  },
  {
    id: 5,
    title_fr: "Stuck in School",
    title_en: "Stuck in School",
    type_fr: "Projet academique",
    type_en: "Academic project",
    category: "Game Development",
    description_fr:
      "Jeu cooperatif Unity ou deux amis doivent s'echapper d'un lycee en resolvant des enigmes.",
    description_en:
      "Unity cooperative game where two friends must escape a high school by solving puzzles.",
    role_fr:
      "Conception gameplay, creation de l'environnement, integration d'objets interactifs et mecaniques de puzzles.",
    role_en:
      "Gameplay design, environment creation, interactive object integration and puzzle mechanics.",
    result_fr: "Prototype jouable base sur l'exploration, la communication et la resolution d'enigmes.",
    result_en: "Playable prototype based on exploration, communication and puzzle solving.",
    technologies: ["Unity", "C#", "3D modeling", "UI", "Animations"],
    image_url: "",
    github_url: "",
    demo_url: "",
    is_visible: 1,
  },
];

export const fallbackEducation = [
  {
    id: 1,
    degree_fr: "Cycle d'ingenieur en Genie Informatique",
    degree_en: "Computer Engineering Degree",
    school: "ENSA Marrakech",
    city: "Marrakech",
    period: "2023 - 2028",
    description_fr: "1ere annee du cycle ingenieur / 3eme annee post-bac.",
    description_en: "First year of the engineering cycle / third year after high school.",
    is_visible: 1,
  },
  {
    id: 2,
    degree_fr: "Baccalaureat Sciences Physiques",
    degree_en: "High School Diploma in Physical Sciences",
    school: "Lycee",
    city: "Maroc",
    period: "2023",
    description_fr: "Mention Tres Bien.",
    description_en: "Highest honors.",
    is_visible: 1,
  },
];

export const fallbackCertifications = [
  { id: 1, name: "Data Analyst with Python", organization: "Cognitive Class", year: "2025", link: "", is_visible: 1 },
  { id: 2, name: "Python for Data Science", organization: "IBM", year: "2025", link: "", is_visible: 1 },
];

export const fallbackLanguages = [
  { id: 1, name_fr: "Arabe", name_en: "Arabic", level_fr: "Langue maternelle", level_en: "Native", percentage: 100, is_visible: 1 },
  { id: 2, name_fr: "Francais", name_en: "French", level_fr: "Bon niveau", level_en: "Good level", percentage: 78, is_visible: 1 },
  { id: 3, name_fr: "Anglais", name_en: "English", level_fr: "Niveau intermediaire / technique", level_en: "Intermediate / technical", percentage: 65, is_visible: 1 },
];
