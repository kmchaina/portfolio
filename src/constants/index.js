import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "blog",
    title: "Blog",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Systems Analyst",
    icon: web,
  },
  {
    title: "AI Solutions Developer",
    icon: threejs,
  },
  {
    title: "Machine Learning Engineer",
    icon: backend,
  },
  {
    title: "Full Stack Developer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "Python",
    icon: javascript, // Using JS icon as placeholder
  },
  {
    name: "Machine Learning",
    icon: backend,
  },
  {
    name: "AI/ML Frameworks",
    icon: threejs, // Using Three.js icon as placeholder
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Git",
    icon: git,
  },
];

const experiences = [
  {
    title: "AI Solutions Developer",
    company_name: "Tech Innovation Lab",
    icon: threejs,
    iconBg: "#383E56",
    date: "2022 - Present",
    points: [
      "Developed AI-powered applications using machine learning frameworks and modern web technologies.",
      "Analyzed business requirements and designed intelligent systems to solve complex problems.",
      "Implemented machine learning models and integrated them into scalable web applications.",
      "Collaborated with cross-functional teams to deliver AI solutions that drive business value.",
    ],
  },
  {
    title: "Systems Analyst",
    company_name: "Digital Solutions Corp",
    icon: web,
    iconBg: "#E6DEDD",
    date: "2021 - Present",
    points: [
      "Analyzed business processes and requirements to design efficient system solutions.",
      "Developed technical specifications and system architecture documentation.",
      "Collaborated with stakeholders to identify opportunities for process improvement.",
      "Implemented data analysis tools and reporting systems for business intelligence.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "AI Startup",
    icon: backend,
    iconBg: "#383E56",
    date: "2020 - Present",
    points: [
      "Built full-stack applications with AI/ML integration using React, Node.js, and Python.",
      "Developed RESTful APIs and microservices for scalable AI applications.",
      "Implemented data processing pipelines and machine learning model deployment.",
      "Created interactive dashboards and data visualization tools for AI insights.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "AI-Powered Analytics Dashboard",
    description:
      "Enterprise-grade analytics platform that reduced reporting time by 70% using TensorFlow neural networks and React. Processes 10M+ data points daily with 99.9% accuracy. Features real-time ML predictions, automated insights generation, and interactive 3D visualizations.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "tensorflow",
        color: "green-text-gradient",
      },
      {
        name: "react",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    live_demo_link: "https://analytics-demo.com",
    case_study_link: "/case-studies/analytics-dashboard",
  },
  {
    name: "Smart Process Automation System",
    description:
      "AI-driven automation platform that increased operational efficiency by 85% for enterprise clients. Built with Node.js microservices and MongoDB, featuring ML-powered workflow optimization, automated task assignment, and intelligent decision-making capabilities.",
    tags: [
      {
        name: "nodejs",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "ai/ml",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    live_demo_link: "https://automation-demo.com",
    case_study_link: "/case-studies/process-automation",
  },
  {
    name: "3D AI Visualization Platform",
    description:
      "Cutting-edge platform combining Three.js WebGL with machine learning to create immersive data experiences. Handles 50GB+ datasets with real-time rendering, achieving 60fps performance. Features AI-powered insights, interactive 3D models, and collaborative visualization tools.",
    tags: [
      {
        name: "threejs",
        color: "blue-text-gradient",
      },
      {
        name: "machine-learning",
        color: "green-text-gradient",
      },
      {
        name: "webgl",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    live_demo_link: "https://3d-viz-demo.com",
    case_study_link: "/case-studies/3d-visualization",
  },
];

export { services, technologies, experiences, testimonials, projects };
