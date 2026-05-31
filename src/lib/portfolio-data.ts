import type { IconType } from "react-icons";
import { FaAmazon, FaLinkedinIn, FaMicrosoft } from "react-icons/fa6";
import {
  SiApollographql,
  SiDocker,
  SiExpress,
  SiFramer,
  SiGithub,
  SiGithubactions,
  SiGraphql,
  SiGreensock,
  SiInstagram,
  SiKubernetes,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiRedis,
  SiReact,
  SiSignal,
  SiSupabase,
  SiTailwindcss,
  SiTelegram,
  SiTypescript,
  SiVercel,
  SiX,
} from "react-icons/si";

export type SocialLink = {
  label: string;
  href: string;
  icon: IconType;
};

export type Technology = {
  name: string;
  icon?: IconType;
};

export type Project = {
  title: string;
  description: string;
  stack: string[];
  repoHref: string;
  demoHref: string;
  summary: string;
};

export const socials: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gopaldas006", icon: FaLinkedinIn },
  { label: "Instagram", href: "https://www.instagram.com/infiniteloop_dev/", icon: SiInstagram },
  { label: "X", href: "https://x.com/GopaalBuilds", icon: SiX },
  { label: "Signal", href: "https://signal.me/#eu/x6N65ma88Oh-_RMMysI4DSdUC74RNgvQxVTTd1Uju_thnU2-SMVFyKxZdKw6wM8q", icon: SiSignal },
  { label: "Telegram", href: "https://t.me/TheUnseenBro", icon: SiTelegram },
  { label: "GitHub", href: "https://github.com/Developer-Gopaal", icon: SiGithub },
];

export const heroStats = [
  { value: "6+", label: "Years building products" },
  { value: "30+", label: "Web apps shipped" },
  { value: "99", label: "Focus on clarity" },
];

export const frontendTech: Technology[] = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Framer Motion", icon: SiFramer },
  { name: "GSAP", icon: SiGreensock },
  { name: "Lenis" },
];

export const backendTech: Technology[] = [
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "NestJS", icon: SiNestjs },
  { name: "REST APIs", icon: SiGraphql },
  { name: "GraphQL", icon: SiApollographql },
];

export const databaseTech: Technology[] = [
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MySQL", icon: SiMysql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Redis", icon: SiRedis },
  { name: "Supabase", icon: SiSupabase },
];

export const cloudTech: Technology[] = [
  { name: "Docker", icon: SiDocker },
  { name: "Kubernetes", icon: SiKubernetes },
  { name: "AWS", icon: FaAmazon },
  { name: "Azure", icon: FaMicrosoft },
  { name: "Vercel", icon: SiVercel },
  { name: "Nginx", icon: SiNginx },
  { name: "GitHub Actions", icon: SiGithubactions },
];

export const aiTech: Technology[] = [
  { name: "OpenAI APIs", icon: SiOpenai },
  { name: "LangChain" },
  { name: "Vector Databases" },
  { name: "RAG" },
  { name: "AI Integrations" },
];

export const projects: Project[] = [
  {
    title: "Atlas Commerce",
    description:
      "A premium commerce platform focused on fast product discovery, predictable checkout flows, and conversion-first content architecture.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Stripe"],
    repoHref: "https://github.com/Developer-Gopaal",
    demoHref: "#contact",
    summary: "Composable storefront, content modules, and high-performance product experiences.",
  },
  {
    title: "PulseOps Dashboard",
    description:
      "An internal operations console for monitoring API health, task queues, and deployment status across distributed services.",
    stack: ["React", "NestJS", "GraphQL", "Docker", "Kubernetes"],
    repoHref: "https://github.com/Developer-Gopaal",
    demoHref: "#contact",
    summary: "Systems view for teams shipping software with reliability and clarity.",
  },
  {
    title: "Signal AI Studio",
    description:
      "An AI workflow surface that combines retrieval, prompt orchestration, and human review into a simple production process.",
    stack: ["OpenAI", "Supabase", "Next.js", "Vercel", "LangChain"],
    repoHref: "https://github.com/Developer-Gopaal",
    demoHref: "#contact",
    summary: "Practical AI integration with a focus on trust, speed, and maintainability.",
  },
];

export const experienceBullets = [
  "Designed and shipped scalable applications with strong frontend architecture and reusable UI systems.",
  "Built reliable backend services, REST and GraphQL APIs, and data models optimized for growth.",
  "Improved application speed, deployment workflows, and cloud readiness across modern stacks.",
  "Collaborated with founders, teams, and clients to translate product goals into production software.",
];

export const services = [
  "Freelance Projects",
  "Contract Opportunities",
  "Startup Collaborations",
  "Remote Development",
  "Full Stack Development",
  "Web Application Development",
  "API Development",
  "Cloud Solutions",
  "Technical Consulting",
];

export const contactDefaults = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "gopaldas3880@gmail.com",
  subject: process.env.NEXT_PUBLIC_CONTACT_SUBJECT ?? "Project inquiry for Gopal",
};