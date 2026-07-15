export const links = {
  scholar: "https://scholar.google.com/citations?user=eqFfAEMAAAAJ&hl=en",
  github: "https://github.com/Sanwar021",
  linkedin: "https://www.linkedin.com/in/sanwarislam17/",
  researchgate: "https://www.researchgate.net/profile/Md-Islam-2707?ev=hdr_xprf",
  instagram: "https://www.instagram.com/mr.raw420_/?hl=en",
  facebook: "https://www.facebook.com/sanwar.islam.2024/",
  award: "https://fse.ewubd.edu/achievement-details/cse-students-won-two-springer-icdmis-2024-best-paper-awards",
};

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  area: string;
  abstract: string;
  url?: string;
  featured?: boolean;
};

export const publications: Publication[] = [
  {
    title: "Measuring Accuracy of Different Machine Learning Algorithms on Expectations and Experiences of University Students",
    url: "https://ieeexplore.ieee.org/abstract/document/11171720",
    authors: "Sarah Samiha Zaman, Md Jakir Hossain, Md Sanwarul Islam, et al.",
    venue: "IEEE Conference Proceedings · QPAIN",
    year: "2025",
    area: "Machine Learning",
    abstract: "A comparative study of machine-learning approaches for understanding and measuring university students’ expectations and experiences.",
  },
  {
    title: "Earthquake Magnitude Prediction: A Survey on Machine Learning Models, Datasets, Techniques, Challenges, and Future Directions",
    url: "https://link.springer.com/chapter/10.1007/978-981-96-6303-3_42",
    authors: "Md Sanwarul Islam, et al.",
    venue: "Research publication",
    year: "2024",
    area: "Data Science",
    abstract: "A structured survey of datasets and predictive models used for earthquake-magnitude forecasting, with open challenges and future research directions.",
  },
  {
    title: "Detection of Sugarcane Leaf Diseases Using Custom CNN and ResNet50",
    url: "https://link.springer.com/chapter/10.1007/978-981-96-6303-3_20",
    authors: "Md Sanwarul Islam, et al.",
    venue: "Research publication",
    year: "2024",
    area: "Computer Vision",
    abstract: "An image-classification study comparing a custom convolutional network with transfer learning for agricultural disease detection.",
  },
  {
    title: "Prediction of Glioblastoma Using Data Mining & AI",
    authors: "Md Sanwarul Islam, et al.",
    venue: "Springer publication",
    year: "2025",
    area: "Medical AI",
    abstract: "A medical-AI workflow investigating data-driven methods for glioblastoma prediction and decision support.",
  },
  {
    title: "Deep Learning-Based Classification of Coconut Leaf Diseases Using Optimized CNN Models",
    url: "https://ieeexplore.ieee.org/abstract/document/11172002",
    authors: "Md Sanwarul Islam, et al.",
    venue: "Research publication",
    year: "2025",
    area: "Deep Learning",
    abstract: "Optimized convolutional models for identifying coconut leaf diseases from field imagery and supporting precision agriculture.",
  },
  {
    title: "Green Machine Learning (GML): Energy-Aware Approaches for Sustainable Computing",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-04539-3_9",
    authors: "Md Sanwarul Islam, et al.",
    venue: "Book chapter",
    year: "2025",
    area: "Sustainable AI",
    abstract: "An exploration of energy-aware training, efficient inference, and responsible model design for more sustainable computing.",
  },
  {
    title: "Detection of Lemon Leaf Diseases Using Inception V3-Based Machine Learning Model",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-04539-3_10",
    authors: "Md Sanwarul Islam, et al.",
    venue: "Book chapter",
    year: "2025",
    area: "Computer Vision",
    abstract: "A transfer-learning approach based on Inception V3 for automated detection of common lemon leaf diseases.",
  },
  {
    title: "Forecasting Air Quality: A Comprehensive Survey of Air Pollution Prediction Methods and Applications",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-02790-0_29",
    authors: "Md Sanwarul Islam, et al.",
    venue: "Research publication",
    year: "2025",
    area: "Data Science",
    abstract: "A review of forecasting methods, data sources, and real-world applications for air-quality prediction.",
  },
  {
    title: "Prediction of Glioblastoma Using 3D-CNN",
    url: "https://link.springer.com/chapter/10.1007/978-981-96-6046-9_28",
    authors: "Md. Ashikur Rahoman, Md. Shakil, Md. Sanwarul Islam & Md. Ahnaf Morshed",
    venue: "ICDMIS · Springer LNNS · SCOPUS indexed",
    year: "2024",
    area: "Medical AI",
    abstract: "A 3D convolutional neural-network approach to glioblastoma prediction using volumetric medical imagery.",
    featured: true,
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  categories: string[];
  stack: string[];
  github?: string;
  liveUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "FameX 24/7",
    description: "A polished service-business website that turns workspace discovery into a clear, conversion-focused journey with pricing, location, and quote pathways.",
    image: "/project-famex247.png",
    categories: ["Web Development", "UI/UX"],
    stack: ["Live Production", "Responsive UI", "Business Platform"],
    liveUrl: "https://www.famex247.com/",
    featured: true,
  },
  {
    title: "Upasham Plus",
    description: "A live telemedicine platform connecting patients across Bangladesh with certified doctors through phone, WhatsApp, and nearby Upasham care points.",
    image: "/project-upasham-plus.png",
    categories: ["Web Development", "UI/UX"],
    stack: ["Live Production", "HealthTech", "Responsive UI"],
    liveUrl: "https://upashamplus.com/",
    featured: true,
  },
  {
    title: "Machine Learning Research Lab",
    description: "A collection of supervised-learning experiments, model comparison notebooks, preprocessing workflows, and evaluation reports.",
    image: "/Rectangle40.png",
    categories: ["Machine Learning", "Research"],
    stack: ["Python", "Jupyter", "Scikit-learn", "Pandas"],
    github: "https://github.com/Sanwar021/CSE475",
  },
  {
    title: "Medical Image Intelligence",
    description: "Computer-vision experiments focused on classification workflows, CNN architectures, and interpretable medical-AI research.",
    image: "/Rectangle49.png",
    categories: ["AI", "Research"],
    stack: ["Python", "TensorFlow", "CNN", "OpenCV"],
    github: links.github,
  },
  {
    title: "AI Analytics Dashboard",
    description: "A responsive research dashboard concept for monitoring datasets, experiments, metrics, and model performance.",
    image: "/Rectangle37.png",
    categories: ["Data Science", "UI/UX"],
    stack: ["React", "TypeScript", "Data Viz", "Figma"],
    github: links.github,
  },
  {
    title: "CSE Data Structures",
    description: "Coursework and practical implementations of core data structures and algorithms with clear, reusable C programs.",
    image: "/Rectangle38.png",
    categories: ["Web Development"],
    stack: ["C", "Algorithms", "Data Structures"],
    github: "https://github.com/Sanwar021/CSE-207",
  },
  {
    title: "Researcher Portfolio",
    description: "This responsive academic portfolio, designed to present publications, research impact, and technical projects clearly.",
    image: "/Rectangle50.png",
    categories: ["Web Development", "UI/UX"],
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    github: links.github,
  },
];
