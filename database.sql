CREATE DATABASE IF NOT EXISTS portfolio_imrane
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE portfolio_imrane;

SET NAMES utf8mb4;

DROP TABLE IF EXISTS contact_messages;
DROP TABLE IF EXISTS certifications;
DROP TABLE IF EXISTS education;
DROP TABLE IF EXISTS languages;
DROP TABLE IF EXISTS skills;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS profile;
DROP TABLE IF EXISTS admins;

CREATE TABLE admins (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  email VARCHAR(180) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE profile (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(160) NOT NULL,
  title_fr VARCHAR(255) NOT NULL,
  title_en VARCHAR(255) NOT NULL,
  description_fr TEXT NOT NULL,
  description_en TEXT NOT NULL,
  city VARCHAR(120) NOT NULL,
  country VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(60) NOT NULL,
  github_url VARCHAR(255),
  linkedin_url VARCHAR(255),
  profile_photo VARCHAR(255),
  cv_file VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE projects (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title_fr VARCHAR(180) NOT NULL,
  title_en VARCHAR(180) NOT NULL,
  type_fr VARCHAR(140) NOT NULL,
  type_en VARCHAR(140) NOT NULL,
  category VARCHAR(140) NOT NULL,
  description_fr TEXT NOT NULL,
  description_en TEXT NOT NULL,
  role_fr TEXT,
  role_en TEXT,
  result_fr TEXT,
  result_en TEXT,
  technologies TEXT,
  image VARCHAR(255),
  github_url VARCHAR(255),
  demo_url VARCHAR(255),
  is_visible TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE skills (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(120) NOT NULL,
  level TINYINT UNSIGNED NOT NULL DEFAULT 50,
  is_visible TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE languages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name_fr VARCHAR(100) NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  level_fr VARCHAR(140) NOT NULL,
  level_en VARCHAR(140) NOT NULL,
  percentage TINYINT UNSIGNED NOT NULL DEFAULT 50,
  is_visible TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE education (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  degree_fr VARCHAR(180) NOT NULL,
  degree_en VARCHAR(180) NOT NULL,
  school VARCHAR(180) NOT NULL,
  city VARCHAR(120) NOT NULL,
  period VARCHAR(80) NOT NULL,
  description_fr TEXT,
  description_en TEXT,
  is_visible TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE certifications (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(180) NOT NULL,
  organization VARCHAR(160) NOT NULL,
  year VARCHAR(20) NOT NULL,
  link VARCHAR(255),
  is_visible TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE contact_messages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  email VARCHAR(180) NOT NULL,
  subject VARCHAR(180) NOT NULL,
  message TEXT NOT NULL,
  is_read TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO admins (username, email, password) VALUES
('admin', 'imranechahlane@gmail.com', '$2y$10$7Mo5rXOVoZ9vwvDttr4/wOfuftgw.3MtU66T2Q/Q4w/fb1zzD1FQq');

INSERT INTO profile (
  id,
  full_name,
  title_fr,
  title_en,
  description_fr,
  description_en,
  city,
  country,
  email,
  phone,
  github_url,
  linkedin_url,
  profile_photo,
  cv_file
) VALUES (
  1,
  'Imrane Chahlane',
  'Élève ingénieur en Génie Informatique, passionné par l’IA et le développement logiciel',
  'Computer Engineering Student passionate about AI and Software Development',
  'Je suis Imrane Chahlane, élève ingénieur en Génie Informatique à l’ENSA Marrakech. Passionné par l’intelligence artificielle, le machine learning, la computer vision et le développement logiciel, je construis progressivement mon parcours autour de projets concrets qui combinent technologie, créativité et résolution de problèmes. Ce portfolio présente mon évolution, mes compétences, mes projets et les expériences qui façonnent mon profil d’ingénieur.',
  'I am Imrane Chahlane, a Computer Engineering student at ENSA Marrakech. Passionate about Artificial Intelligence, Machine Learning, Computer Vision, and Software Development, I am progressively building my career through practical projects that combine technology, creativity, and problem-solving. This portfolio showcases my journey, skills, projects, and the experiences shaping my engineering profile.',
  'Marrakech',
  'Maroc',
  'imranechahlane@gmail.com',
  '0767467419',
  'https://github.com/Imrane-Chahlane',
  'https://www.linkedin.com/in/imrane-chahlane',
  NULL,
  'uploads/cv/CV_IMRANE_CHAHLANE.pdf'
);

INSERT INTO projects (
  title_fr,
  title_en,
  type_fr,
  type_en,
  category,
  description_fr,
  description_en,
  role_fr,
  role_en,
  result_fr,
  result_en,
  technologies,
  image,
  github_url,
  demo_url,
  is_visible
) VALUES
(
  'StoreEye Cup',
  'StoreEye Cup',
  'Projet personnel',
  'Personal project',
  'Computer Vision / AI',
  'StoreEye Cup est un projet de computer vision basé sur l’analyse d’images capturées dans un café à l’aide d’un Raspberry Pi placé au niveau du comptoir. L’objectif est de classifier automatiquement les types de cafés préparés par le barman, puis de générer un rapport en fin de journée indiquant le nombre de cafés vendus selon chaque type.',
  'StoreEye Cup is a computer vision project based on image analysis captured in a café using a Raspberry Pi placed near the counter. The goal is to automatically classify the types of coffee prepared by the bartender and generate a daily report showing the number of coffees sold by type.',
  'Annotation des images selon les types de cafés, préparation des données pour l’entraînement, suivi du développement et accompagnement des autres parties techniques.',
  'Image annotation by coffee type, training-data preparation, development tracking, and support for other technical parts.',
  'Système intelligent visant à reconnaître les types de cafés à partir d’images et produire automatiquement un rapport statistique journalier.',
  'Smart system designed to recognize coffee types from images and automatically produce a daily statistical report.',
  'YOLOv11, Computer Vision, Raspberry Pi, annotation d’images, Python',
  NULL,
  NULL,
  NULL,
  1
),
(
  'House Price Prediction',
  'House Price Prediction',
  'Projet personnel',
  'Personal project',
  'Machine Learning',
  'Projet de machine learning basé sur l’analyse d’une base de données immobilière. L’objectif est de prédire le prix des maisons en fonction de plusieurs caractéristiques comme la surface, le nombre de pièces et d’autres informations liées au logement.',
  'A machine learning project based on real estate data analysis. The goal is to predict house prices based on features such as area, number of rooms, and other housing-related information.',
  'Réalisation complète du projet : traitement des données, analyse, entraînement du modèle et évaluation des performances.',
  'Complete project delivery: data processing, analysis, model training, and performance evaluation.',
  'Modèle capable d’estimer le prix d’une maison à partir de ses caractéristiques principales.',
  'Model able to estimate a house price from its main characteristics.',
  'Python, Pandas, NumPy, Scikit-learn',
  NULL,
  NULL,
  NULL,
  1
),
(
  'GuardLM',
  'GuardLM',
  'Projet d’équipe - Hackathon',
  'Team project - Hackathon',
  'LLM Security / AI',
  'GuardLM est un projet visant à renforcer la sécurité des chatbots et applications basées sur l’intelligence artificielle contre les attaques par injection de prompts.',
  'GuardLM is a project designed to improve the security of chatbots and AI-based applications against prompt injection attacks.',
  'Développement d’un service de détection des prompts malveillants, conception de la logique du service et intégration dans une interface web.',
  'Development of a malicious prompt detection service, service-logic design, and integration into a web interface.',
  'Création d’un site web proposant un service de protection contre les injections de prompts.',
  'Creation of a website offering a protection service against prompt injections.',
  'LLM, Python, NLP, classification de prompts, développement web',
  NULL,
  NULL,
  NULL,
  1
),
(
  'Prédiction des maladies cardiaques',
  'Heart Disease Prediction',
  'Projet académique',
  'Academic project',
  'Machine Learning / Healthcare AI',
  'Application web intelligente capable d’extraire des informations à partir de données médicales, répondre à des questions et prédire la présence d’une maladie cardiaque chez un patient.',
  'An intelligent web application capable of extracting information from medical data, answering questions, and predicting the presence of heart disease in a patient.',
  'Réalisation de la partie machine learning, préparation des données, entraînement du modèle de classification et intégration du modèle.',
  'Machine learning part delivery, data preparation, classification model training, and model integration.',
  'Application web offrant plusieurs services destinés aux médecins : prédiction, extraction d’informations médicales et chatbot.',
  'Web application offering several services for doctors: prediction, medical information extraction, and chatbot.',
  'Python, Pandas, NumPy, Scikit-learn, Machine Learning, développement web',
  NULL,
  NULL,
  NULL,
  1
),
(
  'Stuck in School',
  'Stuck in School',
  'Projet académique',
  'Academic project',
  'Game Development',
  'Stuck in School est un jeu coopératif développé sous Unity, dans lequel deux amis se retrouvent piégés dans un lycée et doivent collaborer pour s’échapper en résolvant des énigmes et en interagissant avec l’environnement.',
  'Stuck in School is a cooperative game developed with Unity, where two friends are trapped in a high school and must collaborate to escape by solving puzzles and interacting with the environment.',
  'Participation à la conception du gameplay, à la création de l’environnement, à l’intégration des objets interactifs, aux mécaniques de puzzles et au suivi global.',
  'Participation in gameplay design, environment creation, interactive object integration, puzzle mechanics, and overall project tracking.',
  'Prototype jouable basé sur l’exploration, la communication entre joueurs et la résolution d’énigmes.',
  'Playable prototype based on exploration, player communication, and puzzle solving.',
  'Unity, C#, modélisation 3D, système d’interaction, UI, animations',
  NULL,
  NULL,
  NULL,
  1
);

INSERT INTO skills (name, category, level, is_visible) VALUES
('Python', 'Programming Languages', 80, 1),
('C', 'Programming Languages', 65, 1),
('C++', 'Programming Languages', 60, 1),
('PHP', 'Backend / Web', 70, 1),
('JavaScript', 'Backend / Web', 65, 1),
('Flask', 'Backend / Web', 60, 1),
('SQL', 'Databases', 70, 1),
('MySQL', 'Databases', 70, 1),
('MongoDB', 'Databases', 55, 1),
('Supabase', 'Databases', 55, 1),
('Machine Learning', 'AI / Data Science', 70, 1),
('Computer Vision', 'AI / Data Science', 65, 1),
('NumPy', 'AI / Data Science', 70, 1),
('Pandas', 'AI / Data Science', 70, 1),
('Scikit-learn', 'AI / Data Science', 68, 1),
('OpenCV', 'AI / Data Science', 62, 1),
('PyTorch', 'AI / Data Science', 50, 1),
('Git', 'Tools', 72, 1),
('GitHub', 'Tools', 72, 1),
('VS Code', 'Tools', 78, 1),
('Jupyter Notebook', 'Tools', 74, 1),
('Docker', 'DevOps / Deployment', 50, 1),
('Unity', 'Game Development', 60, 1),
('C#', 'Game Development', 55, 1);

INSERT INTO languages (name_fr, name_en, level_fr, level_en, percentage, is_visible) VALUES
('Arabe', 'Arabic', 'Langue maternelle', 'Native language', 100, 1),
('Français', 'French', 'Bon niveau', 'Good level', 78, 1),
('Anglais', 'English', 'Niveau intermédiaire / technique', 'Intermediate / technical level', 65, 1);

INSERT INTO education (degree_fr, degree_en, school, city, period, description_fr, description_en, is_visible) VALUES
('Cycle d’ingénieur en Génie Informatique', 'Computer Engineering Degree', 'ENSA Marrakech', 'Marrakech', '2023 - 2028', 'Année actuelle : 1ère année du cycle ingénieur / 3ème année post-bac.', 'Current year: first year of the engineering cycle / third year after high school.', 1),
('Baccalauréat Sciences Physiques', 'High School Diploma in Physical Sciences', 'Lycée', 'Maroc', '2023', 'Mention Très Bien.', 'Highest honors.', 1);

INSERT INTO certifications (name, organization, year, link, is_visible) VALUES
('Data Analyst with Python', 'Cognitive Class', '2025', NULL, 1),
('Python for Data Science', 'IBM', '2025', NULL, 1);
