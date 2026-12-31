import { ReactNode } from "react";

const backgrounds = {
  dark: "bg-(--color-background)",
  medium: "bg-(--color-surface)",
  light: "bg-(--color-elevated)",
};

const paddings = {
  0: "p-0",
  4: "p-4",
  6: "p-4 md:p-6",
  8: "p-4 md:p-8",
};

const gaps = {
  2: "space-y-2",
  4: "space-y-4",
  6: "space-y-6",
  8: "space-y-8",
};

type CardProps = {
  children: ReactNode;
  background?: keyof typeof backgrounds;
  padding?: keyof typeof paddings;
  gap?: keyof typeof gaps;
  className?: string;
};

const Card = ({ children, background = "dark", padding = 4, gap = 4, className }: CardProps) => {
  return (
    <article
      className={`border border-(--color-border) rounded-xl flex flex-col group transition-all duration-300 ease-in-out h-full w-full overflow-hidden  ${backgrounds[background]} ${paddings[padding]} ${gaps[gap]} ${className}`}>
      {children}
    </article>
  );
};

export default Card;

// font-technical
