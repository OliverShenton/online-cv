import { HiMagnifyingGlass } from "react-icons/hi2";
import Section from "../layout/Section";
import { FaCode } from "react-icons/fa";
import { ReactNode } from "react";
import { LuShieldCheck } from "react-icons/lu";
import Card from "../ui/Card";
import TitleAndSubtitle from "../ui/TitleAndSubtitle";
import SectionCTAButton from "./SectionCTAButton";

type Strength = {
  icon: ReactNode;
  title: string;
  description: string;
};

const strengths: Strength[] = [
  {
    icon: <HiMagnifyingGlass />,
    title: "Analytical thinking",
    description: "Investigating complex problems with a structured, evidence-led approach.",
  },
  {
    icon: <LuShieldCheck />,
    title: "Quality-first mindset",
    description:
      "Applying attention to detail and systematic testing to deliver reliable outcomes.",
  },
  {
    icon: <FaCode />,
    title: "Continuous development",
    description: "Building practical projects and continually expanding my technical knowledge.",
  },
];

const StrengthCard = ({ icon, title, description }: Strength) => {
  return (
    <Card background="medium">
      <div className="flex gap-4">
        <div className="border border-(--color-primary-light) text-(--color-primary-light) bg-(--color-surface) p-4 rounded-md h-fit text-xl">
          {icon}
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-lg fontHeading">{title}</h3>
          <p className="mutedText">{description}</p>
        </div>
      </div>
    </Card>
  );
};

const AboutMe = () => {
  return (
    <Section id="" title="03 / ABOUT ME" background="dark">
      <div className="flex items-center gap-16 space-y-8">
        {/* Left side */}
        <div className="space-y-8">
          {/* Titles - Same size as hero title text*/}
          <TitleAndSubtitle title="A technical mindset." secondTitle="A passion for quality." />

          {/* Body - Same size as hero body text */}
          <div className="text-lg mutedText space-y-8">
            <p>
              I'm a technical professional with a background in forensic science, systems validation
              and software testing, alongside a passion for modern web development.
            </p>
            <p>
              My professional experience has taught me the importance of precision, analytical
              thinking and structured problem-solving. I bring that same mindset to building and
              testing web applications.
            </p>
            <p>
              I'm now looking to bring my combined experience into a technology-focused role where I
              can continue learning, building and improving software.
            </p>
          </div>
          {/* CTA */}
          <div className="flex ">
            <SectionCTAButton href="/about" text="More about me" />
          </div>
        </div>
        {/* Right side */}
        <div className="w-full space-y-8 text-lg">
          {strengths.map((data) => (
            <StrengthCard key={data.title} {...data} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default AboutMe;
