"use client";

// Imports
import Link from "next/link";
import { ClassicButton } from "../ui/Buttons";
import Hr from "./Hr";
import { usePathname } from "next/navigation";
import { IoMdDownload } from "react-icons/io";
import Logo from "../ui/Logo";
import { useState } from "react";
import { NavItem, navItemsHeader } from "@/data/navs";

// Types

type NavItemProps = NavItem & {
  isActive: boolean;
  onClick?: () => void;
};

type HamburgerProps = {
  isOpen: boolean;
};

type MobileNavProps = {
  pathname: string;
  isOpen: boolean;
  onClose: () => void;
};

// Styles

const styles = {
  header: "sticky top-0 backdrop-blur-md z-50 bg-background/75 fontHeading",
  container:
    "max-w-7xl mx-auto py-4 flex items-center justify-between px-4 sm:px-6 md:px-8 xl:px-0",
  navContainer: "hidden md:block space-x-8",
  navItem: "hover:text-(--color-primary)",
  activeLink:
    "text-(--color-primary-light) underline underline-offset-4 underline-(--color-border)",
  inactiveLink: "text-(--color-text)",
  hamburger: "relative flex flex-col justify-center items-center w-8 h-8 cursor-pointer",
  hamburgerLine: "absolute w-7 h-0.5 bg-current rounded-full transition-all duration-300",
  mobileNav: "fixed md:hidden flex flex-col gap-6 px-6 py-6 bg-background w-full text-center",
};

// Helper functions

const isActiveLink = (pathname: string, href: string) => {
  return pathname === href;
};

// Sub components
const NavItems = ({ title, href, isActive, onClick }: NavItemProps) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`${styles.navItem} ${isActive ? styles.activeLink : styles.inactiveLink}`}>
      {title}
    </Link>
  );
};

const Hamburger = ({ isOpen }: HamburgerProps) => {
  return (
    <div className={styles.hamburger}>
      <span className={`${styles.hamburgerLine} ${isOpen ? "rotate-45" : "-translate-y-2"}`} />
      <span className={`${styles.hamburgerLine} ${isOpen ? "opacity-0" : "opacity-100"}`} />
      <span className={`${styles.hamburgerLine} ${isOpen ? "-rotate-45" : "translate-y-2"}`} />
    </div>
  );
};

const MobileNav = ({ pathname, isOpen, onClose }: MobileNavProps) => {
  if (!isOpen) return null;

  return (
    <nav id="mobile-nav" aria-label="Mobile navigation" className={styles.mobileNav}>
      {navItemsHeader.map((data) => (
        <NavItems
          key={data.href}
          {...data}
          isActive={isActiveLink(pathname, data.href)}
          onClick={onClose}
        />
      ))}

      <Hr />

      <ClassicButton buttonColor="outline" className="flex gap-2 items-center justify-center">
        <IoMdDownload />
        <span>Download CV</span>
      </ClassicButton>
    </nav>
  );
};

// Main component

const Header = () => {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header id="header" className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <Logo />

        {/* Desktop navigation */}
        <nav id="desktop-nav" className={styles.navContainer}>
          {navItemsHeader.map((data) => (
            <NavItems key={data.title} {...data} isActive={isActiveLink(pathname, data.href)} />
          ))}
        </nav>

        {/* Desktop CV button */}
        <ClassicButton buttonColor="outline" className="md:flex gap-1 items-center hidden">
          <IoMdDownload />
          <span>CV</span>
        </ClassicButton>

        {/* Mobile hamburger button */}
        <button
          className="block md:hidden"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls={isOpen ? "mobile-nav" : undefined}
          aria-label={isOpen ? "Close menu" : "Open menu"}>
          <Hamburger isOpen={isOpen} />
        </button>
      </div>

      <Hr />

      {/* Mobile dropdown navigation */}
      <MobileNav pathname={pathname} isOpen={isOpen} onClose={closeMenu} />
    </header>
  );
};

// const Header = () => {
//   const pathname = usePathname();
//   const [isOpen, setIsOpen] = useState(false);
//   const toggleMenu = () => {
//     setIsOpen((prev) => !prev);
//   };
//   return (
//     <header id="header" className={styles.header}>
//       <div className={styles.container}>
//         {/* Logo */}
//         <Logo />

//         {/* Desktop Nav */}
//         <nav className="md:flex gap-8 hidden fontBody">
//           {navLinks.map((link) => {
//             const isPage = pathname === link.href;
//             return (
//               <Link
//                 key={link.title}
//                 href={link.href}
//                 className={`hover:text-(--color-primary) ${isPage ? "text-(--color-primary-light) underline underline-offset-4 underline-(--color-border)" : null}`}>
//                 {link.title}
//               </Link>
//             );
//           })}
//         </nav>

//         {/* Mobile Nav */}
//         <button className="flex md:hidden cursor-pointer">{/* <Hamburger /> */}</button>

//         {/* Download CV */}
// <ClassicButton buttonColor="outline" className="md:flex gap-1 items-center hidden">
//   <IoMdDownload />
//   <span>CV</span>
// </ClassicButton>
//       </div>
//       <Hr />
//     </header>
//   );
// };

export default Header;
