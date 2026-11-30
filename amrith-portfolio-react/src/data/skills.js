export const skillGroups = [
  {
    id: "programming",
    label: "Programming",
    eyebrow: "01 / Core languages",
    description: "Languages used for coursework, problem-solving and application development.",
    skills: [
      { name: "Python", level: "Used in projects", evidence: "ML projects" },
      { name: "C", level: "Working knowledge", evidence: "DSA practice" },
      { name: "Java", level: "Working knowledge" }
    ]
  },
  {
    id: "web",
    label: "Web development",
    eyebrow: "02 / Building applications",
    description: "Frontend and backend technologies used to build interactive applications.",
    skills: [
      { name: "React", level: "Used in projects", evidence: "What Can I Cook?" },
      { name: "Tailwind CSS", level: "Used in projects", evidence: "What Can I Cook?" },
      { name: "Express.js", level: "Used in projects", evidence: "What Can I Cook?" },
      { name: "Streamlit", level: "Used in projects", evidence: "ML project interfaces" },
      { name: "Prisma", level: "Used in projects", evidence: "What Can I Cook?" }
    ]
  },
  {
    id: "aiml",
    label: "AI & machine learning",
    eyebrow: "03 / Intelligent systems",
    description: "Machine-learning concepts and libraries applied in academic and personal projects.",
    skills: [
      { name: "Scikit-learn", level: "Used in projects", evidence: "Classification and recommendation" },
      { name: "Pandas", level: "Working knowledge" },
      { name: "NumPy", level: "Working knowledge" },
      { name: "TF-IDF", level: "Used in projects", evidence: "Movie Recommender" },
      { name: "CountVectorizer", level: "Used in projects", evidence: "Movie Recommender" },
      { name: "Logistic Regression", level: "Used in projects", evidence: "Cyberbullying Detection" }
    ]
  },
  {
    id: "data-tools",
    label: "Data & tools",
    eyebrow: "04 / Working toolkit",
    description: "Data handling, databases and development tools. Learning status is shown transparently.",
    skills: [
      { name: "SQL", level: "Working knowledge" },
      { name: "SQLite", level: "Used in projects", evidence: "What Can I Cook?" },
      { name: "Excel", level: "Beginner" },
      { name: "Power BI", level: "Currently learning" },
      { name: "Tableau", level: "Currently learning" },
      { name: "Docker", level: "Working knowledge" },
      { name: "AWS / GCP", level: "Currently learning" }
    ]
  }
];

export const skillLevelNotes = [
  "Used in projects",
  "Working knowledge",
  "Currently learning",
  "Beginner"
];
