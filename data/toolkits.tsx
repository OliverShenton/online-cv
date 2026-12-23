import { Toolkit } from "@/types/toolkit";
import { BsTypescript } from "react-icons/bs";
import { FaCode, FaDev, FaGitAlt, FaGithub, FaHtml5, FaReact } from "react-icons/fa";
import { FaMasksTheater } from "react-icons/fa6";
import { GoGear } from "react-icons/go";
import { IoLogoJavascript } from "react-icons/io";
import { IoLogoVercel } from "react-icons/io5";
import { LuNotepadText } from "react-icons/lu";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiPostman } from "react-icons/si";
import { VscDeveloperTools, VscVscode } from "react-icons/vsc";

export const Toolkits: Toolkit[] = [
  {
    icon: <FaCode />,
    title: "Frontend development",
    description: "Building modern, responsive web applications.",
    badges: [
      {
        icon: <RiNextjsFill />,
        iconCSS: "text-[#000000] bg-[#ffffff] rounded-full",
        title: "Next.js",
      },
      { icon: <FaReact />, iconCSS: "text-[#087ea4]", title: "React" },
      {
        icon: <BsTypescript />,
        iconCSS: "text-[#3178C6] bg-[#fff] rounded",
        title: "TypeScript",
      },
      { icon: <IoLogoJavascript />, iconCSS: "text-[#F0DB4F]", title: "JavaScript" },
      { icon: <RiTailwindCssFill />, iconCSS: "text-[#06B6D4]", title: "Tailwind CSS" },
      { icon: <FaHtml5 />, iconCSS: "text-[#F54927]", title: "HTML & CSS" },
    ],
  },
  {
    icon: <LuNotepadText />,
    title: "Software testing",
    description: "Validating functionality, quality and reliability.",
    badges: [
      { icon: <FaMasksTheater />, title: "Playwright" },
      { icon: <SiPostman />, iconCSS: "text-[#EF5B25]", title: "Postman" },
      { icon: null, title: "Newman" },
      { icon: null, title: "Manual testing" },
      { icon: null, title: "Regression testing" },
      { icon: null, title: "API testing" },
    ],
  },
  {
    icon: <VscDeveloperTools />,
    title: "Development tools",
    description: "Supporting efficient development workflows.",
    badges: [
      { icon: <FaGitAlt />, iconCSS: "text-[#F1502F]", title: "Git" },
      { icon: <FaGithub />, iconCSS: "text-[#ffffff]", title: "GitHub" },
      { icon: <VscVscode />, iconCSS: "text-[#0098FF]", title: "VS Code" },
      { icon: <IoLogoVercel />, iconCSS: "text-[#ffffff]", title: "Vercel" },
      {
        icon: <FaDev />,
        iconCSS: "text-[#4285F4] bg-[#ffffff]",
        title: "DevTools",
      },
      { icon: null, title: "SQL" },
    ],
  },
  {
    icon: <GoGear />,
    title: "Professional technical skills",
    description: "Applying structured approaches to complex systems.",
    badges: [
      { icon: null, title: "Systems validation" },
      { icon: null, title: "LIMS" },
      { icon: null, title: "Defect tracking" },
      { icon: null, title: "Troubleshooting" },
      { icon: null, title: "Change control" },
      { icon: null, title: "Documentation" },
    ],
  },
];
