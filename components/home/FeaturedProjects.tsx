import { Project } from "@/types/project";
import Section from "../layout/Section";
import TitleAndSubtitle from "../ui/TitleAndSubtitle";
import Image from "next/image";
import Hr from "../layout/Hr";
import { projects } from "@/data/projects";
import Link from "next/link";
import { GoArrowRight, GoLinkExternal } from "react-icons/go";
import SectionCTAButton from "./SectionCTAButton";
import { FiGithub } from "react-icons/fi";
import GridLayout from "../layout/GridLayout";
import Card from "../ui/Card";

const transitionCSS = "transition-all duration-300 ease ease-in-out";
const iconCSS =
  "text-xl p-2 border border-(--color-border) rounded-md hover:bg-(--color-background)";

const FeaturedProjectsCard = ({ ...props }: Project) => {
  return (
    <Card background="medium" padding={0} className="hover:border-(--color-primary)">
      <div className="overflow-hidden">
        <Image
          src={props.image}
          alt={props.imageAlt}
          className={`aspect-16/10 group-hover:scale-105 object-cover ${transitionCSS}`}
        />
      </div>
      <div className="flex flex-col flex-1 p-6 gap-6">
        <p className="font-technical text-(--color-primary-light)">{props.category}</p>
        <p
          className={`fontHeading font-semibold text-2xl group-hover:text-(--color-primary) ${transitionCSS}`}>
          {props.title}
        </p>
        <p className="mutedText text-lg">{props.shortDescription}</p>
        {/* technology */}
        <div className="flex flex-wrap gap-2">
          {props.technologies.map((data, idx) => (
            <p
              key={idx}
              className="border border-(--color-border) bg-(--color-elevated) rounded-md text-sm px-4 py-1">
              {data}
            </p>
          ))}
        </div>
        <div className="mt-auto space-y-6">
          <Hr />
          <div className="flex items-center justify-between min-h-10">
            <div className="flex items-center gap-4">
              {props.githubUrl && (
                <Link
                  href={props.githubUrl}
                  className={`${iconCSS} ${transitionCSS}`}
                  title="GitHub">
                  <FiGithub />
                </Link>
              )}
              {props.liveUrl && (
                <Link href={props.liveUrl} className={`${iconCSS} ${transitionCSS}`} title="Live">
                  <GoLinkExternal />
                </Link>
              )}
            </div>
            <Link
              href={`/projects/${props.slug}`}
              className="flex gap-2 items-center justify-end text-(--color-primary) group/project">
              <span>View project</span>
              <GoArrowRight className={`group-hover/project:translate-x-1 ${transitionCSS}`} />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
};

const FeaturedProjects = () => {
  return (
    <Section id="featured-projects" title="05 / FEATURED PROJECTS" background="dark">
      {/* Title */}
      <TitleAndSubtitle
        title={
          <>
            Putting knowledge <span className="text-(--color-primary-light)">into practise</span>.
          </>
        }
        subtitle="A selection of projects showcasing my approach to web development, software testing and technical problem-solving."
      />

      {/* Cards */}
      <GridLayout numberOfColumns={3}>
        {projects
          .filter((data) => data.featured)
          .slice(0, 3)
          .map((data) => (
            <FeaturedProjectsCard key={data.id} {...data} />
          ))}
      </GridLayout>

      {/* CTA */}
      <div className="flex justify-center">
        <SectionCTAButton href="/projects" text="View all projects" />
      </div>
    </Section>
  );
};

export default FeaturedProjects;
