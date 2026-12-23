import { Project } from "@/types/project";

import placeholder from "@/public/placeholder.png";

export const projects: Project[] = [
  {
    id: "1",
    slug: "dw",
    title: "Summit & Stone",
    category: "Web Development",
    shortDescription:
      "A responsive climbing gym website featuring session filtering, dynamic routes and reusable components.",
    image: placeholder,
    imageAlt: "",
    technologies: ["Next.js", "TypeScript", "Tailwind"],
    featured: true,
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "2",
    slug: "12w",
    title: "E-commerce Test Automation",
    category: "Testing",
    shortDescription:
      "Automated end-to-end tests covering authentication, inventory validation and product sorting.",
    image: placeholder,
    imageAlt: "",
    technologies: ["4", "5", "6"],
    featured: true,
    githubUrl: "12",
    liveUrl: "12",
  },
  {
    id: "3",
    slug: "fwqefwqee",
    title: "REST API Testing Suite",
    category: "API testing",
    shortDescription:
      "Structured API testing using response assertions, request chaining and data-driven test scenarios.",
    image: placeholder,
    imageAlt: "",
    technologies: ["7", "8", "9"],
    featured: true,
    githubUrl: "",
    liveUrl: "",
  },
];
