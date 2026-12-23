// Imports

import { FaGithub, FaLinkedinIn, FaRegCheckCircle } from "react-icons/fa";
import Logo from "../ui/Logo";
import Hr from "./Hr";
import Link from "next/link";
import { TfiLocationPin } from "react-icons/tfi";
import { MdOutlineEmail } from "react-icons/md";
import { GoArrowUpRight } from "react-icons/go";
import { navItemsFooter } from "@/data/navs";

// Styles

const styles = {
  // Layout
  footer: "mt-auto bg-[#0B1120]",
  container: "max-w-7xl mx-auto py-8 px-4 sm:px-6 md:px-8 xl:px-0 space-y-6",
  upperContainer: "flex flex-col md:flex-row gap-8 md:gap-12",
  lowerContainer:
    "flex flex-col gap-4 md:flex-row items-center justify-between text-(--color-muted) text-sm",

  // Branding
  logoAndDescription: "flex flex-col md:flex-1 gap-4 text-center md:text-left",

  // Navigation
  navigationContainer:
    "md:flex-1 text-center md:text-left flex flex-col md:flex-row md:justify-end md:gap-16 divide-y md:divide-y-0 divide-(--color-border)",
  navColumn: "space-y-4 py-6 first:pt-0 last:pb-0 md:py-0",
  columnTitle: "capitalize font-semibold",
  link: "flex gap-2 items-center text-(--color-muted) hover:text-(--color-primary) transition-colors duration-300 group",

  // Contact and tagline
  tagline: "flex items-center gap-2 w-fit mx-auto md:mx-0",
  taglineIcon: "text-(--color-success)",
  email: "hover:underline underline-offset-4 hover:text-(--color-primary) transition-colors",

  // Typography
  mutedText: "text-(--color-muted)",
};

// Helper functions

const currentYear = new Date().getFullYear();

// Sub components

const LogoAndDescription = () => {
  return (
    <div className={styles.logoAndDescription}>
      {/* Logo & description */}
      <div>
        <Logo />
      </div>
      <p className={styles.mutedText}>
        Web developer and software tester passionate about building reliable, accessible and
        user-focused digital experiences.
      </p>

      {/* Location */}
      <div className={`${styles.tagline} ${styles.mutedText}`}>
        <TfiLocationPin />
        <span>Manchester, United Kingdom</span>
      </div>

      {/* Email */}
      <a href="mailto:olivermshenton@outlook.com" className={`${styles.tagline} ${styles.email}`}>
        <MdOutlineEmail />
        <span>olivermshenton@outlook.com</span>
      </a>

      <Hr hidden />
    </div>
  );
};

const Navigation = () => {
  return (
    <nav aria-label="Footer navigation" className={styles.navigationContainer}>
      {navItemsFooter.map((group) => (
        <div key={group.title} className={styles.navColumn}>
          <h2 className={styles.columnTitle}>{group.title}</h2>

          <ul className="space-y-3 flex flex-col items-center md:items-start justify-center w-full text-center">
            {group.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target={link.target}
                  rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
                  className={styles.link}>
                  {link.iconBefore}
                  <span>{link.title}</span>
                  {link.iconAfter && (
                    <span className="group-hover:rotate-45 transition-all duration-500">
                      {link.iconAfter}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
};

const LowerContent = () => {
  return (
    <div className={styles.lowerContainer}>
      <p>&copy; {currentYear} Oliver Shenton. All rights reserved.</p>

      <div className={styles.tagline}>
        <FaRegCheckCircle className={styles.taglineIcon} />
        <p>Built with quality in mind.</p>
      </div>
    </div>
  );
};

// Main component

const Footer = () => {
  return (
    <footer id="footer" className={styles.footer}>
      <Hr />

      <div className={styles.container}>
        {/* Upper content */}
        <div className={styles.upperContainer}>
          <LogoAndDescription />
          <Navigation />
        </div>

        <Hr />

        {/* Lower content */}
        <LowerContent />
      </div>
    </footer>
  );
};

export default Footer;
