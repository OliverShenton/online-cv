// Imports

import Section from "../layout/Section";
import TitleAndSubtitle from "../ui/TitleAndSubtitle";
import { LuArrowUpRight, LuCodeXml, LuMicroscope, LuSettings, LuTerminal } from "react-icons/lu";
import { ReactNode } from "react";

// Types

type TimelineEntry = {
  id: string;
  period: string;
  title: string;
  description: string;
  icon: ReactNode;
  tags?: string[];
  current?: boolean;
};

// Constants

const timeline: TimelineEntry[] = [
  {
    id: "early-interests",
    icon: <LuCodeXml />,
    period: "Early interests",
    title: "Discovering programming",
    description:
      "Exploring software development through Java and Android applications, turning ideas into working projects.",
    tags: ["Java", "Android"],
  },
  {
    id: "forensics",
    icon: <LuMicroscope />,
    period: "July 2021 - Present",
    title: "Building a career in forensic science",
    description:
      "Developing analytical, technical and problem-solving skills within a highly regulated forensic laboratory environment.",
    tags: ["Forensic science", "Quality assurance"],
  },
  {
    id: "technical-secondment",
    icon: <LuSettings />,
    period: "Technical secondment",
    title: "Moving closer to technology",
    description:
      "Working alongside a technical team to validate automated systems, design test scripts and investigate software defects.",
    tags: ["Systems validation", "LIMS", "Software testing"],
  },
  {
    id: "personal-development",
    icon: <LuTerminal />,
    period: "Personal development",
    title: "Expanding my technical toolkit",
    description:
      "Building modern web applications and developing practical experience in browser automation and API testing.",
    tags: ["Next.js", "TypeScript", "Playwright", "Postman"],
  },
  {
    id: "present-and-beyond",
    icon: <LuArrowUpRight />,
    period: "Present & beyond",
    title: "The next chapter",
    description:
      "Looking to bring my professional technical experience and development skills together in a technology-focused career.",
    current: true,
  },
];

// Styles

const styles = {
  // Layout
  entry: "relative flex flex-col md:flex-row gap-4 md:gap-8 py-8 first:pt-0 last:pb-0 md:py-0",
  entryContent: "space-y-4",
  timeline: "divide-y divide-(--color-border) md:divide-y-0 md:space-y-16",
  timelineLine:
    "after:hidden md:after:block after:absolute after:content-[''] after:left-7 after:top-14 after:-bottom-10 after:w-px after:bg-(--color-border) last:after:hidden",
  tagList: "flex flex-wrap gap-4",

  period: "text-sm md:text-lg text-(--color-primary-light) font-technical",
  title: "text-base md:text-xl font-semibold",
  description: "text-sm md:text-base text-(--color-muted)",
  iconContainer:
    "hidden md:block text-(--color-primary-light) rounded-full p-4 text-lg md:text-2xl border h-fit w-fit shrink-0",
  iconCurrent: "bg-(--color-elevated) border-(--color-primary)",
  iconNotCurrent: "bg-(--color-surface) border-(--color-border) ",
  tag: "text-xs md:text-sm border border-(--color-muted) rounded-lg px-2 py-1 bg-(--color-elevated)",
};

// Sub components

const PeriodSection = ({ icon, period, title, description, tags, current }: TimelineEntry) => {
  return (
    <li className={`${styles.entry} ${styles.timelineLine}`}>
      <div
        className={
          current
            ? `${styles.iconCurrent} ${styles.iconContainer}`
            : `${styles.iconContainer} ${styles.iconNotCurrent}`
        }
        aria-hidden="true">
        {icon}
      </div>
      <div className={styles.entryContent}>
        <p className={styles.period}>{period}</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {tags && tags.length > 0 && (
          <div className={styles.tagList}>
            {tags?.map((tag, idx) => (
              <span key={idx} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </li>
  );
};

// Main component

const Journey = () => {
  return (
    <Section id="about-my-journey" background="light" title="02 / My journey">
      <TitleAndSubtitle
        title={
          <>
            From forensic science{" "}
            <span className="text-(--color-primary-light)">to technology</span>.
          </>
        }
        subtitle="Different experiences, one consistent interest in understanding, building and improving systems."
      />
      <ol className={styles.timeline}>
        {timeline.map((data) => (
          <PeriodSection key={data.id} {...data} />
        ))}
      </ol>
    </Section>
  );
};

export default Journey;
