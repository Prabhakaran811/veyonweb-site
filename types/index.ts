import type { LucideIcon } from "lucide-react";

export type ProjectImage = {
  src: `/images/projects/${string}.webp`;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  delivery: string;
  statistic: string;
  overview: string;
  scope: readonly string[];
  outcome: string;
  services: readonly string[];
  cover?: ProjectImage;
  heroVideo?: string;
  galleries?: readonly { label: string; images: readonly ProjectImage[] }[];
};

export type Stat = { value: number; suffix?: string; label: string; icon?: LucideIcon };
