"use client";

// Imports
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TiTick } from "react-icons/ti";

// Styles

const styles = {
  container:
    "flex items-center gap-2 group w-fit text-[16px] sm:text-[20px] md:text-[24px] fontHeading mx-auto md:mx-0",
  icon: "bg-(--color-primary) rounded-full group-hover:bg-(--color-success) transition-all duration-300",
  text: "lowercase font-bold",
};

// Main component

const Logo = () => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  return (
    <Link
      href="/"
      onClick={(e) => {
        if (isHomePage) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      className={styles.container}>
      <TiTick className={styles.icon} />
      <p className={styles.text}>oliver.shenton</p>
    </Link>
  );
};

export default Logo;
