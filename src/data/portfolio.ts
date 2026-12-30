import catalog from "./github-projects.json";

export const siteUrl = "https://md-sanwarul-islam.vercel.app";
export const primaryPortraitPath = "/sanwar-home-portrait-wide.jpg";
export const primaryPortraitWidth = 1500;
export const primaryPortraitHeight = 2000;
export const primaryPortraitUrl = `${siteUrl}${primaryPortraitPath}`;

export const links = {
  scholar: "https://scholar.google.com/citations?user=eqFfAEMAAAAJ&hl=en",
  portfolio: `${siteUrl}/`,
  github: "https://github.com/Sanwar021",
  linkedin: "https://www.linkedin.com/in/sanwarislam17/",
  researchgate: "https://www.researchgate.net/profile/Md-Islam-2707",
  instagram: "https://www.instagram.com/mr.raw420_/",
  facebook: "https://www.facebook.com/sanwar.islam.2024/",
  award: "https://fse.ewubd.edu/achievement-details/cse-students-won-two-springer-icdmis-2024-best-paper-awards",
};

export type OfficialProfile = {
  id: "website" | "scholar" | "github" | "researchgate" | "linkedin" | "instagram" | "facebook";
  platform: string;
  url: string;
  handle: string;
  description: string;
  ariaLabel: string;
  isExternal: boolean;
};

export const officialProfiles: OfficialProfile[] = [
  {
    id: "website",
    platform: "Personal Website",
    url: links.portfolio,
    handle: "md-sanwarul-islam.vercel.app",
    description:
      "Official portfolio of Md. Sanwarul Islam (Sanwar Islam) — Software Engineer, AI/ML Engineer & Researcher in Bangladesh.",
    ariaLabel: "Personal Website — Official portfolio of Md. Sanwarul Islam (Sanwar Islam)",
    isExternal: false,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    url: links.linkedin,
    handle: "in/sanwarislam17",
    description:
      "Software engineering career, AI/ML work, East West University CSE education, and professional network.",
    ariaLabel: "LinkedIn — Official profile of Md. Sanwarul Islam (in/sanwarislam17) (opens in a new tab)",
    isExternal: true,
  },
  {
    id: "scholar",
    platform: "Google Scholar",
    url: links.scholar,
    handle: "user=eqFfAEMAAAAJ",
    description: "Indexed academic publications, co-authors, conference citations, and bibliometrics.",
    ariaLabel: "Google Scholar — Official academic profile of Md. Sanwarul Islam (opens in a new tab)",
    isExternal: true,
  },
  {
    id: "github",
    platform: "GitHub",
    url: links.github,
    handle: "github.com/Sanwar021",
    description: "Full-stack React, TypeScript, Go, Python software repositories and machine learning experiments.",
    ariaLabel: "GitHub — Official @Sanwar021 repositories of Md. Sanwarul Islam (opens in a new tab)",
    isExternal: true,
  },
  {
    id: "researchgate",
    platform: "ResearchGate",
    url: links.researchgate,
    handle: "profile/Md-Islam-2707",
    description: "ResearchGate academic profile, published conference chapters, and full-text articles.",
    ariaLabel: "ResearchGate — Official research profile of Md. Sanwarul Islam (opens in a new tab)",
    isExternal: true,
  },
  {
    id: "instagram",
    platform: "Instagram",
    url: links.instagram,
    handle: "@mr.raw420_",
    description:
      "Official Instagram profile of Md. Sanwarul Islam (Sanwar Islam) — Software Engineer, AI/ML Engineer & East West University CSE graduate.",
    ariaLabel: "Instagram — Official profile of Md. Sanwarul Islam (@mr.raw420_) (opens in a new tab)",
    isExternal: true,
  },
  {
    id: "facebook",
    platform: "Facebook",
    url: links.facebook,
    handle: "sanwar.islam.2024",
    description:
      "Official Facebook profile of Md. Sanwarul Islam (Sanwar Islam) — Software Engineer, AI/ML Engineer & Researcher in Bangladesh.",
    ariaLabel: "Facebook — Official profile of Md. Sanwarul Islam (sanwar.islam.2024) (opens in a new tab)",
    isExternal: true,
  },
];

export const verifiedProfiles = officialProfiles.map((item) => item.url);

export type ExperienceItem = {
  period: string;
  role: string;
  organization: string;
  organizationUrl: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
};

export const softwareExperience: ExperienceItem[] = [
  {
    period: "Feb 2026 — Present",
    role: "Software Engineer",
    organization: "Fame IT Networks LTD",
    organizationUrl: "https://famenetworks.net/",
    summary:
      "Developing production full-stack web, healthcare, and business software applications in Bangladesh.",
    responsibilities: [
      "Developing and maintaining full-stack web applications using React, TypeScript, Next.js, Vite, Astro, Go, PostgreSQL, and Firebase.",
      "Building telemedicine workflows, role-based access controls, and digital prescription-management products within the Upasham healthcare ecosystem.",
      "Shipping responsive multi-page company, service-business, and hospitality property management web platforms with REST API integrations.",
    ],
    stack: ["TypeScript", "React", "Next.js", "Astro", "Go", "PostgreSQL", "Firebase", "REST APIs"],
  },
  {
    period: "Nov 2025 — Jan 2026",
    role: "Full-Stack Developer",
    organization: "Softvence",
    organizationUrl: "https://softvence.agency/",
    summary:
      "Delivered frontend and full-stack web application features across collaborative engineering teams.",
    responsibilities: [
      "Engineered responsive frontend interfaces and reusable UI components with modern JavaScript, TypeScript, and React.",
      "Integrated backend REST APIs and relational database workflows to deliver production-ready client applications.",
    ],
    stack: ["JavaScript", "TypeScript", "React", "Node.js", "REST APIs", "Responsive UI"],
  },
];

export const softwareTechnologies = [
  "Software Engineering",
  "Frontend Development",
  "Web Application Development",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Astro",
  "Vite",
  "Go",
  "Python",
  "PostgreSQL",
  "Firebase",
  "REST APIs",
];

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  publisher: string;
  year: string;
  area: string;
  abstract: string;
  doi?: string;
  url?: string;
  featured?: boolean;
};

export const researchDataset: Publication = {
  title: "Jujube Leaf Disease Dataset",
  authors: "M Saddam Hossain Khan, Md Sanwarul Islam, Ramisa Hossain, Nafisa Hossain Arpa, Yougshree Saha Urmy, Tasfia Tahsin Annita, Md. Mohsin Uddin, Raihan Ul Islam, Anisur Rahman, Mohammad Rifat Ahmmad Rashid",
  venue: "Mendeley Data ? Version 1 ? Published 3 June 2026",
  publisher: "Mendeley Data",
  year: "2026",
  area: "Research Dataset",
  abstract: "An open collection of 3,498 high-resolution jujube leaf images from BARI, Gazipur, across five classes: healthy, chafer beetle, mealybug insect, leaf end rot, and nutritional deficiency. Includes 1,126 original and 2,372 augmented JPG images.",
  doi: "10.17632/btbvcfz7z4.1",
  url: "https://data.mendeley.com/datasets/btbvcfz7z4/1",
};

export const publications: Publication[] = [
  {
    title: "Measuring Accuracy of Different Machine Learning Algorithms on Expectations and Experiences of University Students",
    url: "https://ieeexplore.ieee.org/abstract/document/11171720",
    doi: "10.1109/qpain66474.2025.11171720",
    authors:
      "Sarah Samiha Zaman, Md Jakir Hossain, Md. Sanwarul Islam, Rafi Islam Chowdhury, Mezbahun Nabi Tasdid, Risul Islam Refat, Reasad Mahmood, Mahedi Masnad Ether, Turjahan Islam, Mohammad Rifat Sarker",
    venue: "2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)",
    publisher: "IEEE",
    year: "2025",
    area: "Machine Learning",
    abstract:
      "A comparative study of machine-learning approaches for understanding and measuring university students’ expectations and experiences.",
  },
  {
    title: "Earthquake Magnitude Prediction: A Survey on Machine Learning Models, Datasets, Techniques, Challenges, and Future Directions",
    url: "https://link.springer.com/chapter/10.1007/978-981-96-6303-3_42",
    doi: "10.1007/978-981-96-6303-3_42",
    authors:
      "Md. Sanwarul Islam, Shamil Bin Hossain Noor, Tansiv Jubayer, Ismail Mahmud Nur, Mahedi Masnad Ether, Nayma Amin Nishy, Shadman Akhter Khan, Rawnak Jahan Taifa, Md Jakir Hossain",
    venue: "Innovations in Data Analytics · Lecture Notes in Networks and Systems",
    publisher: "Springer Nature Singapore",
    year: "2025",
    area: "Data Science",
    abstract:
      "A structured survey of datasets and predictive models used for earthquake-magnitude forecasting, with open challenges and future research directions.",
  },
  {
    title: "Detection of Sugarcane Leaf Diseases Using Custom CNN and ResNet50",
    url: "https://link.springer.com/chapter/10.1007/978-981-96-6303-3_20",
    doi: "10.1007/978-981-96-6303-3_20",
    authors:
      "Md. Sanwarul Islam, Tansiv Jubayer, Shamil Bin Hossain Noor, Ismail Mahmud Nur, Rawnak Jahan Taifa, Sraboni Mahbub, Md. Jakir Hossain",
    venue: "Innovations in Data Analytics · Lecture Notes in Networks and Systems",
    publisher: "Springer Nature Singapore",
    year: "2025",
    area: "Computer Vision",
    abstract:
      "An image-classification study comparing a custom convolutional network with transfer learning for agricultural disease detection.",
  },
  {
    title: "Prediction of Glioblastoma Using Data Mining & AI",
    authors: "Md. Sanwarul Islam, et al.",
    venue: "Springer publication",
    publisher: "Springer",
    year: "2025",
    area: "Medical AI",
    abstract:
      "A medical-AI workflow investigating data-driven methods for glioblastoma prediction and decision support.",
  },
  {
    title: "Deep Learning-Based Classification of Coconut Leaf Diseases Using Optimized CNN Models",
    url: "https://ieeexplore.ieee.org/abstract/document/11172002",
    doi: "10.1109/qpain66474.2025.11172002",
    authors:
      "Md. Sanwarul Islam, Ramisa Hossain Arna, Nafisa Hossain Arpa, Md. Mehedi Hasan Tazim, Risul Islam Refat, Mahedi Masnad Ether, Turjahan Islam, Shadman Akhter Khan, Md Jakir Hossain",
    venue: "2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)",
    publisher: "IEEE",
    year: "2025",
    area: "Deep Learning",
    abstract:
      "Optimized convolutional models for identifying coconut leaf diseases from field imagery and supporting precision agriculture.",
  },
  {
    title: "Green Machine Learning (GML): Energy-Aware Approaches for Sustainable Computing",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-04539-3_9",
    doi: "10.1007/978-3-032-04539-3_9",
    authors:
      "Md. Sanwarul Islam, Ismail Mahmud Nur, Tahamina Akter Mim, Mahedi Masnad Ether, Jotirmoy Debnath Badhan, Shamil Bin Hossain Noor, Sadman Islam, Abu Talha, Md. Jakir Hossain",
    venue: "Proceedings of International Conference on Computational Intelligence and Information Retrieval · Lecture Notes in Networks and Systems",
    publisher: "Springer Nature Switzerland",
    year: "2026",
    area: "Sustainable Computing",
    abstract:
      "An exploration of energy-aware training, efficient inference, and responsible model design for green machine learning and sustainable computing.",
  },
  {
    title: "Detection of Lemon Leaf Diseases Using Inception V3-Based Machine Learning Model",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-04539-3_10",
    doi: "10.1007/978-3-032-04539-3_10",
    authors:
      "Md. Sanwarul Islam, Md. Mahedi Hasan Turjoy, Risul Islam Refat, Mahedi Masnad Ether, Ismail Mahmud Nur, Shamil Bin Hossain Noor, Disha Sikder Puja, Sabit Al Alfi, Md. Jakir Hossain",
    venue: "Proceedings of International Conference on Computational Intelligence and Information Retrieval · Lecture Notes in Networks and Systems",
    publisher: "Springer Nature Switzerland",
    year: "2026",
    area: "Computer Vision",
    abstract:
      "A transfer-learning approach based on Inception V3 for automated detection of common lemon leaf diseases.",
  },
  {
    title: "Forecasting Air Quality: A Comprehensive Survey of Air Pollution Prediction Methods and Applications",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-02790-0_29",
    doi: "10.1007/978-3-032-02790-0_29",
    authors:
      "Md. Sanwarul Islam, Ramisa Hossain Arna, Tasnimul Hassan Shad, Tahamina Akter Mim, Ismail Mahmud Nur, Mahedi Masnad Ether, Sabit Al Alfi, Anindita Sutradhar, Nafisa Hossain Arpa, Sayed Abdul Mokit, Abu Talha, Md. Jakir Hossain",
    venue: "Proceedings of International Conference on Computational Intelligence and Information Retrieval · Lecture Notes in Networks and Systems",
    publisher: "Springer Nature Switzerland",
    year: "2026",
    area: "Data Science",
    abstract:
      "A review of forecasting methods, data sources, and real-world applications for air-quality prediction.",
  },
  {
    title: "Prediction of Glioblastoma Using 3D-CNN",
    url: "https://link.springer.com/chapter/10.1007/978-981-96-6046-9_28",
    doi: "10.1007/978-981-96-6046-9_28",
    authors:
      "Md. Ashikur Rahoman, Md. Shakil, Md. Sanwarul Islam, Md. Ahnaf Morshed, Ahmed Wasif Reza",
    venue: "Data Mining and Information Security (ICDMIS 2024) · Springer LNNS · SCOPUS indexed",
    publisher: "Springer Nature Singapore",
    year: "2025",
    area: "Medical AI",
    abstract:
      "A 3D convolutional neural-network approach to glioblastoma prediction using volumetric medical imagery.",
    featured: true,
  },
];

export const profile = {
  name: "Md. Sanwarul Islam",
  akaText: "Also known professionally as Sanwar Islam.",
  alternateName: ["Sanwar Islam", "Sanwarul Islam", "Md Sanwarul Islam"],
  headline: "Software Engineer | AI/ML Engineer | Researcher",
  schemaJobTitle: "Software Engineer, AI/ML Engineer and Researcher",
  siteUrl,
  portfolioUrl: links.portfolio,
  repoUrl: "https://github.com/Sanwar021/Md-Sanwarul-Islam",
  email: "sanwarislam84193@gmail.com",
  location: "Dhaka, Bangladesh",
  country: "Bangladesh",
  education: "BSc in Computer Science and Engineering, East West University",
  employer: {
    name: "Fame IT Networks LTD",
    url: "https://famenetworks.net/",
  },
  shortBio:
    "Meet Md. Sanwarul Islam, also known as Sanwar Islam — a Software Engineer, AI/ML Engineer and researcher from Bangladesh, educated at East West University.",
  bioParagraphs: [
    "Md. Sanwarul Islam, also known as Sanwar Islam, is a Bangladesh-based Software Engineer, AI/ML Engineer and researcher with a Computer Science and Engineering background from East West University. His professional work and interests span software engineering, web development, artificial intelligence, machine learning, computer vision, medical AI and sustainable computing.",
    "In software engineering, he builds production web, telemedicine, and business software systems using React, TypeScript, JavaScript, Next.js, Astro, Go, and PostgreSQL—working as a Software Engineer at Fame IT Networks LTD and previously as a Full-Stack Developer at Softvence.",
    `In AI and machine learning research, he has ${publications.length} listed publications across Springer and IEEE venues in medical AI, computer vision, and green machine learning, recognized with the Best Paper Award at ICDMIS 2024.`,
  ],
  knowsAbout: [
    "Software Engineering",
    "Frontend Development",
    "Web Application Development",
    "JavaScript",
    "TypeScript",
    "React",
    "Machine Learning",
    "Artificial Intelligence",
    "Deep Learning",
    "Computer Vision",
    "Medical AI",
    "Sustainable Computing",
    "Green Machine Learning",
  ],
};

export const personId = `${siteUrl}/#person`;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: profile.name,
  alternateName: profile.alternateName,
  url: `${siteUrl}/`,
  mainEntityOfPage: `${siteUrl}/about`,
  image: {
    "@type": "ImageObject",
    "@id": `${siteUrl}/#primary-portrait`,
    url: primaryPortraitUrl,
    contentUrl: primaryPortraitUrl,
    width: primaryPortraitWidth,
    height: primaryPortraitHeight,
    caption: "Md. Sanwarul Islam — Software Engineer, AI/ML Engineer and Researcher in Bangladesh",
    representativeOfPage: true,
  },
  description: profile.shortBio,
  jobTitle: `${profile.schemaJobTitle}.`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "East West University",
  },
  worksFor: {
    "@type": "Organization",
    name: profile.employer.name,
    url: profile.employer.url,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "Bangladesh",
  },
  award: "Best Paper Award at ICDMIS 2024",
  knowsAbout: profile.knowsAbout,
  sameAs: verifiedProfiles,
};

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

const previewFiles = new Set(
  Object.keys(import.meta.glob("/public/project-previews/*.webp")).map((path) =>
    path.split("/").pop()!.replace(/\.webp$/, "")
  )
);

export const projects: Project[] = [
  {
    title: "FameX 24/7",
    description:
      "A polished service-business website that turns workspace discovery into a clear, conversion-focused journey with pricing, location, and quote pathways.",
    image: "/project-famex247.png",
    categories: ["Web Development", "UI/UX"],
    stack: ["Live Production", "Responsive UI", "Business Platform"],
    liveUrl: "https://www.famex247.com/",
    featured: true,
  },
  {
    title: "Upasham Plus",
    description:
      "A live telemedicine platform connecting patients across Bangladesh with certified doctors through phone, WhatsApp, and nearby Upasham care points.",
    image: "/project-upasham-plus.png",
    categories: ["Web Development", "UI/UX"],
    stack: ["Live Production", "HealthTech", "Responsive UI"],
    liveUrl: "https://upashamplus.com/",
    featured: true,
  },
  ...catalog
    .map((project) => ({
      ...project,
      image: previewFiles.has(project.slug) ? `/project-previews/${project.slug}.webp` : "",
    }))
    .sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image))),
];

// Curated live applications displayed in the homepage engineering section.
export const homepageLiveProjects: Project[] = [
  ...projects.filter((project) => project.title === "FameX 24/7"),
  {
    title: "Spice 'N' Rice",
    description: "An Indian restaurant website showcasing made-to-order cuisine, biriyanis, and fresh naan in Richardson, Texas.",
    image: "",
    categories: ["Web Development", "Hospitality"],
    stack: ["Live Production"],
    liveUrl: "https://yummyspicenrice.com/",
  },
  {
    title: "MainStay Suites Addison-Dallas",
    description: "An extended-stay hotel website presenting apartment-style suites in Addison, Texas, near the Dallas Tollway.",
    image: "",
    categories: ["Web Development", "Hospitality"],
    stack: ["Live Production"],
    liveUrl: "https://mainstaysuitesaddison.com/",
  },
  {
    title: "Magneto Solution",
    description: "A marketing services website bringing together strategy, creative services, digital execution, and campaign performance.",
    image: "",
    categories: ["Web Development", "Business"],
    stack: ["Live Production"],
    liveUrl: "https://magnetosolution.com/",
  },
  {
    title: "HotelOS",
    description: "A property management portal for hotel operations, with a dedicated sign-in for authorized staff.",
    image: "",
    categories: ["Business Tools", "Hospitality"],
    stack: ["Live Production"],
    liveUrl: "https://pms.famenetworks.net/login",
  },
  {
    title: "Fame Inventory Management",
    description: "A dedicated inventory management application for Fame Networks.",
    image: "",
    categories: ["Business Tools", "Inventory"],
    stack: ["Live Production"],
    liveUrl: "https://inventory.famenetworks.net/",
  },
  ...projects.filter((project) => project.title === "Bombastic IELTS"),
];
