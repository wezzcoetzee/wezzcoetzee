import type { ShipDate } from './ship-date';

export type Project = {
  name: string;
  repo?: string;
  description?: string;
};

export type Entry = {
  date: ShipDate;
  category: 'Projects' | 'Work' | 'Talks' | 'Writing';
  title: string;
  summary?: string;
  paragraphs: string[];
  archived?: boolean;
  projects?: Project[];
  links?: { label: string; url: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  steps?: string[];
  diagram?: 'office' | 'onboarding';
};

export function repository(repo: string) {
  return `https://github.com/wezzcoetzee/${repo}`;
}
