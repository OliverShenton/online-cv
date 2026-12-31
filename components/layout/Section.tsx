import { ReactNode } from "react";
import Hr from "./Hr";

const backgrounds = {
  dark: "bg-(--color-background)",
  light: "bg-(--color-surface)",
};

const paddings = {
  8: "py-8",
  16: "py-8 md:py-16",
  24: "py-8 md:py-24",
};

type SectionProps = {
  id: string;
  children: ReactNode;
  background: keyof typeof backgrounds;
  padding?: keyof typeof paddings;
  title: string;
  underline?: boolean;
  className?: string;
};

const Section = ({
  id,
  children,
  padding = 16,
  title = "00 / Title here",
  className,
  background,
  underline,
}: SectionProps) => {
  return (
    <>
      <section id={id} className={`${className} ${backgrounds[background]} z-40`}>
        <div
          className={`max-w-7xl mx-auto space-y-12 px-4 sm:px-6 md:px-8 xl:px-0 ${paddings[padding]}`}>
          <h2 className="uppercase font-technical tracking-widest text-(--color-primary) text-sx sm:text-sm md:text-base">
            {title}
          </h2>
          <div className="space-y-12 text-sm sm:text-base">{children}</div>
        </div>
      </section>
      {underline && <Hr />}
    </>
  );
};

export default Section;
