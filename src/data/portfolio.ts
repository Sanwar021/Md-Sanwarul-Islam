import catalog from "./github-projects.json";

export const siteUrl = "https://md-sanwarul-islam-one.vercel.app";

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

export const verifiedProfiles = [
  links.scholar,
  links.portfolio,
  links.linkedin,
  links.github,
  links.researchgate,
  links.instagram,
  links.facebook,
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

export const publications: Publication[] = [
  {
    title: "Measuring Accuracy of Different Machine Learning Algorithms on Expectations and Experiences of University Students",
    url: "https://ieeexplore.ieee.org/abstract/document/11171720",
    doi: "10.1109/qpain66474.2025.11171720",
    authors:
      "Sarah Samiha Zaman, Md Jakir Hossain, Md Sanwarul Islam, Rafi Islam Chowdhury, Mezbahun Nabi Tasdid, Risul Islam Refat, Reasad Mahmood, Mahedi Masnad Ether, Turjahan Islam, Mohammad Rifat Sarker",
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
      "Md Sanwarul Islam, Shamil Bin Hossain Noor, Tansiv Jubayer, Ismail Mahmud Nur, Mahedi Masnad Ether, Nayma Amin Nishy, Shadman Akhter Khan, Rawnak Jahan Taifa, Md Jakir Hossain",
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
      "Md Sanwarul Islam, Ramisa Hossain Arna, Nafisa Hossain Arpa, Md. Mehedi Hasan Tazim, Risul Islam Refat, Mahedi Masnad Ether, Turjahan Islam, Shadman Akhter Khan, Md Jakir Hossain",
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
    area: "Sustainable AI",
    abstract:
      "An exploration of energy-aware training, efficient inference, and responsible model design for more sustainable computing.",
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
  alternateName: ["Md Sanwarul Islam", "Sanwar Islam"],
  headline: "AI/ML Engineer | Researcher | Computer Vision & Sustainable AI",
  siteUrl,
  portfolioUrl: links.portfolio,
  repoUrl: "https://github.com/Sanwar021/Md-Sanwarul-Islam",
  email: "sanwarislam84193@gmail.com",
  location: "Dhaka, Bangladesh",
  education: "B.Sc. in Computer Science and Engineering, East West University",
  employer: {
    name: "Fame IT Networks LTD",
    url: "https://famenetworks.net/",
  },
  shortBio:
    "Md. Sanwarul Islam is an AI/ML Engineer and Computer Science and Engineering graduate (B.Sc.) from East West University specializing in machine learning, computer vision, medical AI, Sustainable and Green Machine Learning, academic research, and full-stack software engineering.",
  bioParagraphs: [
    "I am an AI/ML Engineer and Computer Science and Engineering graduate (B.Sc.) from East West University, specializing in machine learning, artificial intelligence, computer vision, and medical AI.",
    "My academic research includes volumetric medical imaging—featured in our Springer ICDMIS Best Paper Award-winning 3D-CNN study on glioblastoma prediction—alongside computer vision for crop disease classification and Sustainable and Green Machine Learning.",
    `With ${publications.length} listed research publications across IEEE and Springer venues and hands-on software engineering experience building full-stack web systems, I focus on translating rigorous AI research into reliable, real-world software.`,
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Medical AI",
    "Sustainable AI",
    "Green Machine Learning",
    "Data Science",
    "Full-Stack Software Engineering",
  ],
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
