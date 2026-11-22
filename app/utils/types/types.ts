export type RingSpec = { radius: string; count: number; tiltX: number; tiltZ: number; speed: number; dir: 1 | -1 };
export type Key = "projects" | "stack" | "about" | "contact";
export type Styles = { [key: string]: string };
export type Service = {
  id: string;
  title: string;
  description: string;
  cta: string;
  points: string[];
  tag: string;
  heroQuestion: string;
  whyItMatters: string;
  factors: { title: string; description: string }[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
  useCases: string[],
};