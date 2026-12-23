import { IoBriefcaseOutline, IoBugOutline } from "react-icons/io5";
import Section from "../layout/Section";
import { VscChecklistCompact } from "react-icons/vsc";
import { FaCode } from "react-icons/fa";
import { ReactNode } from "react";

type Highlights = { icon: ReactNode; statistic: string; heading: string; description: string };

const highlights: Highlights[] = [
  {
    icon: <IoBriefcaseOutline />,
    statistic: "5+ years",
    heading: "Professional experience",
    description: "Working in a regulated technical environment.",
  },
  {
    icon: <VscChecklistCompact />,
    statistic: "20-25",
    heading: "Structured validation tests",
    description: "Designed and executed during a technical secondment.",
  },
  {
    icon: <IoBugOutline />,
    statistic: "30+",
    heading: "Defects & enhancements",
    description: "Identified and tracked through iterative testing.",
  },
  {
    icon: <FaCode />,
    statistic: "Development",
    heading: "Modern web applications",
    description: "Building with React, Next.js and TypeScript.",
  },
];

const iconAndTitleCSS = "text-(--color-primary-light) text-2xl font-semibold font-technical";

const Card = ({ icon, statistic, heading, description }: Highlights) => {
  return (
    <article className="space-y-4">
      <div className={iconAndTitleCSS}>{icon}</div>
      <p className={iconAndTitleCSS}>{statistic}</p>
      <p className="text-lg">{heading}</p>
      <p className="mutedText text-lg">{description}</p>
    </article>
  );
};

const ProfessionalHighlights = () => {
  return (
    <Section id="" title="02 / PROFESSIONAL HIGHLIGHTS" padding={8} background="light">
      <div className="grid grid-cols-4 gap-16 divide-x divide-(--color-border)">
        {highlights.map((data) => (
          <Card key={data.heading} {...data} />
        ))}
      </div>
    </Section>
  );
};

export default ProfessionalHighlights;
