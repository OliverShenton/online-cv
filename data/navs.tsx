// Imports

import { ReactNode } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";

// Types

export type NavItem = {
  title: string;
  href: string;
  target?: "_blank";
  iconBefore?: ReactNode;
  iconAfter?: ReactNode;
};

export type NavGroup = {
  title: string;
  links: NavItem[];
};

// Constants

export const navItemsHeader: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Skills", href: "/skills" },
  { title: "Projects", href: "/projects" },
  { title: "Contact", href: "/contact" },
];

export const navItemsFooter: NavGroup[] = [
  {
    title: "Navigation",
    links: [
      { title: "Home", href: "/" },
      { title: "About", href: "/about" },
      { title: "Skills", href: "/skills" },
      { title: "Projects", href: "/projects" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        title: "Contact",
        href: "/contact",
      },
      {
        title: "LinkedIn",
        href: "https://www.linkedin.com/in/olivershenton/",
        target: "_blank",
        iconBefore: <FaLinkedinIn />,
        iconAfter: <GoArrowUpRight />,
      },
      {
        title: "GitHub",
        href: "https://github.com/OliverShenton",
        target: "_blank",
        iconBefore: <FaGithub />,
        iconAfter: <GoArrowUpRight />,
      },
      { title: "Download CV", href: "/download", target: "_blank" },
    ],
  },
];
