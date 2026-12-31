import { GoArrowRight } from "react-icons/go";
import Section from "../layout/Section";
import { LinkButton } from "../ui/Buttons";
import { IoMdDownload } from "react-icons/io";
import Terminal from "./Terminal";

const headerCSS = "text-7xl font-bold";

const Hero = () => {
  return (
    <Section
      id="home-hero"
      className="homepageHeroRadialGradientBackground homepageHeroGridBackground"
      title="01 / INTRODUCTION"
      underline
      background="dark">
      {/* Introduction & CTA */}
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div className="space-y-10 max-w-1/2">
          <div className="space-y-4 fontHeading">
            <h2 className={`${headerCSS}`}>Hello, I'm Oliver.</h2>
            <h3 className={`${headerCSS} text-(--color-primary-light)`}>I build. I test.</h3>
            <h4 className={`${headerCSS}`}>I improve.</h4>
          </div>
          <p className="text-2xl font-semibold">Web Developer & Software Tester</p>
          <p className=" mutedText">
            Combining hands-on experience in software testing and systems validation with a passion
            for building modern, accessible and reliable web applications.
          </p>

          {/* CTA buttons */}
          <div className="flex gap-4">
            <LinkButton
              buttonColor="primary"
              href="/projects"
              className="flex gap-2 items-center group">
              <span>Explore my work</span>
              <GoArrowRight className="group-hover:translate-x-1 transition-all duration-500" />
            </LinkButton>
            <LinkButton buttonColor="outline" href="" className="flex gap-2 items-center">
              <IoMdDownload />
              <span>Download CV</span>
            </LinkButton>
          </div>

          {/* Open to opportunities */}
          <div className="flex gap-2 items-center ">
            <span className="text-(--color-success)">●</span>
            <span>Open to new opportunities</span>
          </div>
        </div>

        {/* Terminal */}
        <Terminal />
      </div>
    </Section>
  );
};

export default Hero;
