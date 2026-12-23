import type { StaticImageData } from "next/image";

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: "Web Development" | "Testing" | "API testing";
  shortDescription: string;
  image: StaticImageData;
  imageAlt: string;
  technologies: string[];
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
};
