import { CiMail } from "react-icons/ci";
import Section from "../layout/Section";
import Link from "next/link";
import { GoArrowRight, GoArrowUpRight } from "react-icons/go";
import { ClassicButton } from "../ui/Buttons";
import { IoMdDownload } from "react-icons/io";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
// import SectionCTAButton from "./SectionCTAButton";

const headerCSS = "text-6xl font-bold";

const text = {
  title: "Let's build something",
  titleTwo: "great together.",
  description:
    "I'm looking for opportunities in web development, software testing and technology. If you think I'd be a good fit for your team, I'd love to hear from you.",
};

const socialLinks = [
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
];

const ContactCTA = () => {
  return (
    <Section id="" title="06 / GET IN TOUCH" background="light">
      {/* Box */}
      <div className="homepageHeroRadialGradientBackground homepageHeroGridBackground border border-(--color-border) rounded-xl p-16 gap-8 flex flex-col items-center justify-center">
        {/* Tag */}
        <div className="flex gap-2 items-center border border-(--color-border) px-4 py-2 rounded-full bg-(--color-elevated)">
          <span className="text-(--color-success)">●</span>
          <span>Open to new opportunities</span>
        </div>

        {/* Body */}
        <p className={`${headerCSS}`}>{text.title}</p>
        <p className={`${headerCSS} text-(--color-primary-light)`}>{text.titleTwo}</p>
        <p className="max-w-3/4 text-center mutedText text-lg">{text.description}</p>

        {/* CTA buttons */}
        <div className="flex gap-4">
          <Link
            href="/contact"
            className="flex gap-2 items-center group w-fit px-6 py-3 rounded-md border border-(--color-primary) bg-(--color-primary) hover:bg-(--color-primary-hover) transition-all duration-500">
            <CiMail />
            <span>Get in touch</span>
            <GoArrowRight className="group-hover:translate-x-1 transition-all duration-500" />
          </Link>
          <ClassicButton
            buttonColor="outline"
            className="flex gap-2 items-center group w-fit px-6 py-3 rounded-md border border-(--color-primary) transition-all duration-500">
            <IoMdDownload />
            <span>Download CV</span>
          </ClassicButton>
        </div>

        {/* Social links */}
        <div className="flex gap-8">
          {socialLinks.map((data) => (
            <Link
              key={data.title}
              href={data.href}
              target={data.target}
              className="flex items-center gap-2 text-(--color-muted) hover:text-(--color-primary) group">
              {data.iconBefore && <span>{data.iconBefore}</span>}
              <span>{data.title}</span>
              {data.iconAfter && (
                <span className="group-hover:rotate-45 transition-all duration-500">
                  {data.iconAfter}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ContactCTA;
