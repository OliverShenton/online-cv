// Imports

import { ReactNode } from "react";
import Section from "../layout/Section";
import Card from "../ui/Card";
import {
  LuBriefcaseBusiness,
  LuCalendar,
  LuCircleCheck,
  LuCodeXml,
  LuMapPin,
} from "react-icons/lu";
import IconBubble from "../ui/IconBubble";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";
import { IoMdDownload } from "react-icons/io";

// Types

type OverviewProps = {
  icon: ReactNode;
  title: string;
  description: string;
  highlight?: boolean;
};

// Constants

const intro = {
  eyebrow: "A little more about me",
  titleOne: "Driven by curiosity.",
  titleTwo: "Built on precision.",
  descriptionOne:
    "I'm Oliver, a technical professional with a background in forensic science and a growing focus on software testing and web development.",
  descriptionTwo:
    "I enjoy understanding how systems work, solving complex problems and finding ways to make things better. Whether I'm validating a technical process or building a web application, quality is at the centre of my approach.",
};

const overview: OverviewProps[] = [
  { icon: <LuBriefcaseBusiness />, title: "Current role", description: "Senior DNA Analyst" },
  { icon: <LuCalendar />, title: "Professional experience", description: "5+ years" },
  {
    icon: <LuCodeXml />,
    title: "Technical focus",
    description: "Software testing & web development",
  },
  { icon: <LuMapPin />, title: "Location", description: "North West England, UK" },
  {
    icon: <LuCircleCheck />,
    title: "Availability",
    description: "Open to new opportunities",
    highlight: true,
  },
];

// Styles

const styles = {
  // Layout
  flexLayout: "flex items-center flex-col md:flex-row gap-8 md:gap-16",
  flexLeft: "flex-3",
  flexRight: "flex-2",

  // Card layout
  cardTitle: "uppercase text-sm",
  cardMap: "flex flex-col gap-4 divide-y divide-(--color-border)",
  cardSection: "flex items-center gap-4 pb-4",

  // Card details
  sectionDetails: "space-y-2",
  sectionTitle: "uppercase text-xs md:text-sm",
  sectionDescription: "font-bold text-xs md:text-sm",
  sectionHighlight: "text-(--color-success)",

  // Intro
  introOuterSection: "space-y-6 md:space-y-8",
  introIndividualSection: "space-y-2 md:space-y-4",
  introEyebrow: "text-base md:text-xl",
  introTitle: "font-semibold text-3xl md:text-6xl",
  introDescription: "text-sm md:text-lg",

  // Buttons
  buttonSection: "flex flex-col md:flex-row gap-4 md:gap-6",
  buttonSkeleton:
    "border px-8 py-4 rounded-lg border-(--color-primary) text-center flex gap-2 group items-center justify-center transition-all duration-500 cursor-pointer",
  buttonDownload:
    "bg-(--color-primary) hover:bg-(--color-primary-hover) hover:border-(--color-primary-hover)",
  buttonContact: "bg-(--color-surface) text-(--color-primary)",
  buttonContactIcon: "group-hover:translate-x-1 transition-all duration-500",

  // Text color
  textLightBlue: "text-(--color-primary-light)",
  textMuted: "text-(--color-muted)",
};

// Sub components

const ProfileCard = () => {
  return (
    <Card background="medium" padding={8}>
      <p className={`${styles.cardTitle} ${styles.textLightBlue}`}>Profile overview</p>
      <div className={styles.cardMap}>
        {overview.map((data, idx) => (
          <div key={idx} className={styles.cardSection}>
            <IconBubble className={data.highlight ? styles.sectionHighlight : undefined}>
              {data.icon}
            </IconBubble>
            <div className={styles.sectionDetails}>
              <p className={`${styles.sectionTitle} ${styles.textMuted}`}>{data.title}</p>
              <p
                className={
                  data.highlight
                    ? `${styles.sectionDescription} ${styles.sectionHighlight}`
                    : styles.sectionDescription
                }>
                {data.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

const Intro = () => {
  return (
    <div className={styles.introOuterSection}>
      <p className={`${styles.textMuted} ${styles.introEyebrow}`}>{intro.eyebrow}</p>
      <div className={styles.introIndividualSection}>
        <h2 className={styles.introTitle}>{intro.titleOne}</h2>
        <h3 className={`${styles.introTitle} ${styles.textLightBlue}`}>{intro.titleTwo}</h3>
      </div>
      <div
        className={`${styles.introDescription} ${styles.introIndividualSection} ${styles.textMuted}`}>
        <p>{intro.descriptionOne}</p>
        <p>{intro.descriptionTwo}</p>
      </div>
      <div className={styles.buttonSection}>
        <button className={`${styles.buttonSkeleton} ${styles.buttonDownload}`}>
          <IoMdDownload />
          <span>Download CV</span>
        </button>
        <Link href={"/contact"} className={`${styles.buttonSkeleton} ${styles.buttonContact}`}>
          <span>Get in touch</span>
          <GoArrowRight className={styles.buttonContactIcon} />
        </Link>
      </div>
    </div>
  );
};

// Main component

const Introduction = () => {
  return (
    <Section
      id="about-introduction"
      background="dark"
      title="01 / Introduction"
      underline
      className="homepageHeroRadialGradientBackground homepageHeroGridBackground">
      <div className={styles.flexLayout}>
        {/* leftside */}
        <div className={styles.flexLeft}>{<Intro />}</div>

        {/* rightside */}
        <div className={styles.flexRight}>
          <ProfileCard />
        </div>
      </div>
    </Section>
  );
};

export default Introduction;
