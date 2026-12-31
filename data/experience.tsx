import { ReactNode } from "react";
import { LuBriefcaseBusiness, LuGraduationCap, LuUsers } from "react-icons/lu";

// Types
export type Achievement = {
  icon: ReactNode;
  title: string;
  subtitle: string;
  description: string;
};

// Constants

export const achievements: Achievement[] = [
  {
    icon: <LuBriefcaseBusiness />,
    title: "5+ years",
    subtitle: "Professional experience",
    description: "Within a regulated technical environment.",
  },
  {
    icon: <LuUsers />,
    title: "2-6",
    subtitle: "Analysts coordinated",
    description: "Supporting daily laboratory operations as Lab Owner.",
  },
  {
    icon: <LuGraduationCap />,
    title: "Lead trainer",
    subtitle: "Training & development",
    description: "Training and assessing colleagues across multiple processes.",
  },
];

export const employment = {
  jobRole: "Senior DNA Analyst",
  jobLocation: "Eurofins Forensic Services",
  jobTime: "July 2021 - Present",
  overview: [
    "Working within a highly regulated forensic laboratory environment, combining analytical responsibilities with technical troubleshooting, operational coordination and quality assurance.",
    "Trusted to investigate technical issues, support colleagues and maintain the reliability of laboratory systems and processes.",
  ],
  roleTags: [
    "LIMS",
    "Troubleshooting",
    "Quality Assurance",
    "Leadership",
    "Training",
    "Documentation",
  ],
  responsibilities: [
    {
      title: "Technical troubleshooting",
      description: "First-line investigation of software, automation and equipment issues.",
    },
    {
      title: "Analytical problem-solving",
      description: "Evaluating complex data against defined quailty criteria.",
    },
    {
      title: "Operational ownership",
      description: "Coordinating laboratory workflows and prioritising urgent work.",
    },
    {
      title: "Training & development",
      description: "Developing training materials, supporting and assessing colleagues.",
    },
    {
      title: "Quality & continuous improvement",
      description: "Contributing to internal audits, change control and process improvements.",
    },
  ],
};
