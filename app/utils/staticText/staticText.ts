import { Key } from "../types/types";

export const projects = [
  { title: "House Crafting", category: "Web", description: "Aplicación web para diseñar y personalizar planos de viviendas", link: "https://house-crafting-improved.vercel.app/" },
  { title: "Somos Builders Corp", category: "Web", description: "Aplicación web para la gestión de proyectos de construcción", link: "https://somosbuilderscorp.com/" },
];

export const stacks = [
  { group: "Frontend", items: ["Angular", "React", "Next.js", "TypeScript", "Ionic", "RxJS", "NgRx", "Signals", "Zustand", "TanStack Query", "React Hook Form", "HTML", "SCSS", "Tailwind", "Angular Material", "LitElement", "Cells", "Gluon"] },
  { group: "WordPress", items: ["Personalización de temas", "Plugins", "WP REST API", "ACF"] },
  { group: "Backend", items: ["Node.js", "NestJS", "APIs REST", "WebSockets", "RabbitMQ", "Swagger", "Prisma", "Java", "Fastify", "Sequelize", "JWT", "OAuth2", "Bcrypt", "Argon2", "HMAC", "Helmet"] },
  { group: "IA y Automatización", items: ["MCP", "Herramientas de desarrollo con IA", "Ingeniería de prompts"] },
  { group: "Cloud y DevOps", items: ["AWS EC2", "AWS S3", "AWS RDS", "AWS Lambda", "CloudFront", "Docker", "Kubernetes", "CI/CD", "Jenkins"] },
  { group: "Bases de datos", items: ["PostgreSQL", "MySQL", "Redis", "MongoDB"] },
  { group: "Testing", items: ["Jest", "Playwright", "Jasmine", "Karma", "React Testing Library"] },
  { group: "Estándares y documentación", items: ["OpenSpec", "Documentación técnica", "Validación de esquemas"] },
  { group: "Otros", items: ["Git", "Agile/Scrum", "ARIA", "Angular CDK", "axe-core", "i18n", "ngx-translate", "Jira", "Confluence"] },
];

export const profile = {
  tagline: "Tu descripción aquí",
  email: "tu@email.com",
  location: "Tu ciudad",
};

export const items: { key: Key; label: string; hint: string; hue: number }[] = [
  { key: "projects", label: "Proyectos", hint: "Trabajos seleccionados", hue: 210 },
  { key: "stack", label: "Stack", hint: "Tecnologías que domino", hue: 195 },
  { key: "contact", label: "Contacto", hint: "Hablemos de tu proyecto", hue: 200 },
];