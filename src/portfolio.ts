import type { PortfolioConfig } from "./types.ts";

/**
 * Central portfolio configuration.
 * Edit this file to customize your bio, theme, section order, projects, and links.
 */
export const portfolioConfig: PortfolioConfig = {
  site: {
    title: "NexOps Folio — Software & Platform Engineer",
    description:
      "Minimal, configurable developer portfolio built with Next.js, TypeScript, and Tailwind CSS.",
    brandText: "nexops.dev",
    authorName: "Alex Rivera",
    footerText: "Built with Next.js & configurable via config/portfolio.ts",
  },
  theme: {
    defaultMode: "system",
    accent: "emerald",
  },
  sections: [
    { id: "hero", enabled: true },
    { id: "about", enabled: true },
    { id: "experience", enabled: true },
    { id: "projects", enabled: true },
    { id: "skills", enabled: true },
    { id: "blog", enabled: true },
    { id: "contact", enabled: true },
  ],
  nav: [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    greeting: "Hi, I'm",
    name: "Alex Rivera",
    role: "Full-Stack & Platform Engineer",
    tagline:
      "I design reliable cloud infrastructure, developer tooling, and fast, accessible web applications.",
    availability: {
      label: "Open to new opportunities",
      available: true,
    },
    primaryCta: {
      label: "View Projects",
      href: "/projects",
    },
    secondaryCta: {
      label: "Get in Touch",
      href: "/#contact",
    },
  },
  about: {
    heading: "About",
    paragraphs: [
      "I'm a software engineer focused on bridging product engineering and cloud operations. Over the past several years I've built observability dashboards, CI/CD automation, and TypeScript web apps.",
      "I care deeply about clean architecture, fast feedback loops, and documentation that respects the reader's time.",
    ],
    highlights: [
      { label: "Experience", value: "5+ Years" },
      { label: "Projects Shipped", value: "20+" },
      { label: "Focus", value: "Web & DevOps" },
    ],
  },
  experience: {
    heading: "Experience & Education",
    items: [
      {
        type: "work",
        role: "Senior Platform Engineer",
        organization: "CloudScale Systems",
        period: "2024 — Present",
        location: "Remote",
        summary:
          "Leading internal developer platform initiatives, Kubernetes deployment pipelines, and Next.js observability portals.",
        highlights: [
          "Reduced average service deploy time from 18 minutes to under 4 minutes.",
          "Built a self-service environment provisioning portal used by 60+ engineers.",
        ],
      },
      {
        type: "work",
        role: "Full-Stack Software Engineer",
        organization: "Orbit Labs",
        period: "2021 — 2024",
        location: "San Francisco, CA",
        summary:
          "Developed customer-facing analytics dashboards and TypeScript APIs backed by PostgreSQL and Redis.",
        highlights: [
          "Migrated core dashboard to App Router, improving LCP by 38%.",
          "Implemented end-to-end typed API contracts and automated preview environments.",
        ],
      },
      {
        type: "education",
        role: "B.S. in Computer Science",
        organization: "State University of Technology",
        period: "2017 — 2021",
        summary:
          "Focused on distributed systems, operating systems, and human-computer interaction.",
      },
    ],
  },
  projects: {
    heading: "Featured Projects",
    subheading:
      "Selected open-source tools, platform utilities, and web applications.",
    items: [
      {
        title: "NexOps Folio",
        description:
          "A config-driven, minimalist developer portfolio template with MDX blog support and dynamic accent theming.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
        liveUrl: "https://example.com",
        repoUrl: "https://github.com/syfulla/nexops-folio",
        featured: true,
      },
      {
        title: "KubePulse CLI",
        description:
          "Lightweight terminal utility for inspecting pod health, resource pressure, and recent rollout events across clusters.",
        tags: ["Go", "Kubernetes", "CLI"],
        repoUrl: "https://github.com/example/kubepulse",
        featured: true,
      },
      {
        title: "EdgeMetrics",
        description:
          "Real-time Web Vitals and latency collector built on edge workers with zero-config dashboards.",
        tags: ["TypeScript", "Cloudflare Workers", "PostgreSQL"],
        liveUrl: "https://example.com",
        repoUrl: "https://github.com/example/edgemetrics",
        featured: true,
      },
      {
        title: "EnvGuard",
        description:
          "Schema validator for .env files in CI pipelines that catches missing or malformed secrets before deploy.",
        tags: ["Node.js", "Zod", "GitHub Actions"],
        repoUrl: "https://github.com/example/envguard",
        featured: false,
      },
    ],
  },
  skills: {
    heading: "Skills & Stack",
    categories: [
      {
        name: "Frontend",
        items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML/CSS"],
      },
      {
        name: "Backend & Data",
        items: ["Node.js", "Go", "PostgreSQL", "Redis", "REST & GraphQL"],
      },
      {
        name: "Infrastructure & Ops",
        items: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux"],
      },
    ],
  },
  blog: {
    heading: "Writing",
    subheading: "Notes on engineering, infrastructure, and building for the web.",
    previewCount: 3,
  },
  contact: {
    heading: "Contact",
    subheading:
      "Have a project in mind, or just want to say hello? Reach out anytime.",
    email: "hello@example.com",
    location: "Remote / Worldwide",
    socials: [
      {
        platform: "github",
        label: "GitHub",
        href: "https://github.com/syfulla",
      },
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://linkedin.com",
      },
      {
        platform: "email",
        label: "Email",
        href: "mailto:hello@example.com",
      },
    ],
  },
};
