/**
 * Portfolio project content.
 * Descriptions use implementation details already shared by Amrith.
 * Unknown implementation details are intentionally not invented.
 */
export const projects = [
  {
    id: "cyberbullying-detection",
    number: "01",
    title: "Cyberbullying Message Detection",
    shortTitle: "SafeSpeak",
    category: "Machine learning",
    projectType: "Personal project",
    status: "completed",
    tagline: "A machine-learning approach to identifying potentially harmful messages.",
    summary:
      "SafeSpeak analyses a text message and classifies whether it may contain cyberbullying. It applies text preprocessing and TF-IDF feature extraction before using a Logistic Regression classifier to make a prediction through a Streamlit interface.",
    problem:
      "Cyberbullying often happens through short text messages, comments and online conversations. Manually reviewing every message can be difficult, so SafeSpeak explores how a machine-learning model can help flag potentially harmful language for closer attention.",
    approach:
      "The application converts message text into numerical features using TF-IDF and passes those features to a Logistic Regression classification model. The model's predicted class is presented through a Streamlit interface. The prediction is intended as an initial signal for review, not as a definitive judgement about a person or conversation.",
    contribution:
      "Built the machine-learning project using Python, scikit-learn and Streamlit, bringing together text-based classification and an interactive interface for trying message predictions.",
    technologies: ["Python", "scikit-learn", "TF-IDF", "Logistic Regression", "Streamlit"],
    highlights: [
      "Text preprocessing and TF-IDF feature extraction",
      "Logistic Regression for message classification",
      "Interactive Streamlit interface for testing messages"
    ],
    learnings: [
      "How unstructured text is transformed into numerical features that a machine-learning model can process.",
      "Why precision, recall and false-positive analysis matter when classifying sensitive language, and why automated predictions should support rather than replace human judgement."
    ],
    links: [{ label: "Live demo", href: "https://safespeak.amrith.engineer" }],
    screenshots: [],
    cover: {
      variant: "safety",
      eyebrow: "TEXT CLASSIFICATION",
      visualTitle: "Words\nmatter.",
      visualSubtitle: "Exploring safer digital conversations."
    }
  },
  {
    id: "movie-recommender",
    number: "02",
    title: "Movie Recommender System",
    shortTitle: "Movie Recommender",
    category: "Machine learning",
    projectType: "Personal project",
    status: "completed",
    tagline: "Discover films through the similarities between their content.",
    summary:
      "A content-based movie recommendation application that uses text vectorization to represent movie information and identify films with similar content. The project uses Python, scikit-learn and Streamlit.",
    problem:
      "Choosing what to watch can be overwhelming when there are thousands of titles available. A recommendation system can make discovery easier by suggesting films related to a movie the user already likes.",
    approach:
      "The project uses text representation techniques including TF-IDF and CountVectorizer to convert movie information into numerical vectors. Similarity between these representations is used to identify related titles and generate recommendations. The Streamlit interface makes the recommendation workflow accessible to users.",
    contribution:
      "Developed the recommendation workflow in Python, used scikit-learn text vectorization techniques to represent movie information, and built the user-facing application with Streamlit.",
    technologies: ["Python", "scikit-learn", "TF-IDF", "CountVectorizer", "Streamlit"],
    highlights: [
      "Content-based movie discovery",
      "Text feature extraction using TF-IDF and CountVectorizer",
      "Streamlit interface for exploring recommendations"
    ],
    learnings: [
      "How text vectorization represents descriptive information as numerical features.",
      "How content similarity can be used to recommend related items, along with the importance of the information available for each movie."
    ],
    links: [{ label: "Live demo", href: "https://movie.amrith.engineer" }],
    screenshots: [],
    cover: {
      variant: "cinema",
      eyebrow: "CONTENT-BASED DISCOVERY",
      visualTitle: "Find your\nnext favourite.",
      visualSubtitle: "Stories connected by what makes them similar."
    }
  },
  {
    id: "rural-health-guide",
    number: "03",
    title: "Rural Health Guide",
    shortTitle: "Rural Health Guide",
    category: "Health technology",
    projectType: "Personal project",
    status: "completed",
    tagline: "A focused digital guide to make health information easier to find.",
    summary:
      "Rural Health Guide is a digital health-information project designed around making useful, understandable guidance more accessible to people in rural communities.",
    problem:
      "People may find it difficult to locate health information that is clear, relevant and easy to understand. This project focuses on presenting health-related guidance in a more approachable digital format.",
    approach:
      "The project is centred on organizing health information into a guide that users can access digitally. The description is intentionally limited to the project's confirmed purpose; specific modules, medical content sources, language options and technical implementation are not stated until they can be checked against the live application.",
    contribution:
      "Created Rural Health Guide as a personal project, focusing on the goal of making health-related information easier to access and understand. The exact implementation responsibilities and technical stack should be described only after reviewing the deployed application and source code.",
    technologies: [],
    highlights: [
      "Digital access to health-related guidance",
      "Information presented with clarity and ease of use as the central goal"
    ],
    learnings: [
      "Why health information should be presented clearly and responsibly.",
      "Why the accuracy, source and scope of health content matter when building an informational application."
    ],
    links: [{ label: "Live demo", href: "https://ruralhealthguide.amrith.engineer" }],
    screenshots: [],
    cover: {
      variant: "health",
      eyebrow: "ACCESSIBLE INFORMATION",
      visualTitle: "Health,\nmade clearer.",
      visualSubtitle: "Useful guidance, thoughtfully presented."
    }
  },
  {
    id: "what-can-i-cook",
    number: "04",
    title: "What Can I Cook?",
    shortTitle: "What Can I Cook?",
    category: "Full-stack web application",
    projectType: "Personal project",
    status: "completed",
    tagline: "Find recipe ideas using the ingredients already in your kitchen.",
    summary:
      "What Can I Cook? is a full-stack recipe discovery application. Users can find recipe ideas from available ingredients, narrow results with filters, save favourites and explore community-submitted recipes. It includes user authentication and a database-backed backend.",
    problem:
      "People often have ingredients at home but are unsure what they can prepare with them. Searching through recipes one by one takes time and may not account for the ingredients already available.",
    approach:
      "The application brings ingredient-based recipe matching into a single discovery flow. A React frontend communicates with an Express backend, while Prisma and SQLite provide the database layer. JWT is used for authentication. Recipe filters, favourites and community recipes extend the core discovery experience.",
    contribution:
      "Personally built the React frontend, Express backend and Prisma/SQLite database integration. Implemented JWT authentication, ingredient-matching functionality, recipe filters, favourites and community recipe features, and handled testing and deployment.",
    technologies: ["React", "Tailwind CSS", "Express", "Prisma", "SQLite", "JWT"],
    highlights: [
      "Ingredient-based recipe matching",
      "Recipe filtering and favourites",
      "JWT authentication and community recipe functionality",
      "Full-stack implementation from frontend to database"
    ],
    learnings: [
      "How to connect a React user interface to backend routes and a persistent database.",
      "How authentication, data modelling and user-facing features fit together in a full-stack application."
    ],
    links: [{ label: "Live demo", href: "https://whatcanicook.amrith.engineer" }],
    screenshots: [],
    cover: {
      variant: "recipe",
      eyebrow: "INGREDIENT-LED DISCOVERY",
      visualTitle: "What's in\n your kitchen?",
      visualSubtitle: "A little inspiration from what you have."
    }
  }
];

export const projectStatusLabel = {
  draft: "Draft",
  "in-progress": "In progress",
  completed: "Completed",
  archived: "Archived"
};
