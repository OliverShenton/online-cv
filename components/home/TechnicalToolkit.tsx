import { Toolkit } from "@/types/toolkit";
import Section from "../layout/Section";
import { Toolkits } from "@/data/toolkits";
import Hr from "../layout/Hr";
import TitleAndSubtitle from "../ui/TitleAndSubtitle";
import SectionCTAButton from "./SectionCTAButton";
import GridLayout from "../layout/GridLayout";
import Card from "../ui/Card";

const ToolkitCard = ({ icon, title, description, badges }: Toolkit) => {
  return (
    <Card padding={8} className="hover:border-[#475569]" gap={6}>
      <div className="text-(--color-primary-light) text-2xl">{icon}</div>
      <h3 className="font-semibold text-2xl fontHeading">{title}</h3>
      <p className="mutedText text-lg">{description}</p>
      <Hr />
      <div className="flex flex-wrap gap-4">
        {badges.map((data) => (
          <div
            key={data.title}
            className="flex gap-2 items-center p-2 border border-(--color-border) rounded-md bg-(--color-surface) hover:bg-[#1E293B] transition-colors duration-500">
            {data.icon && <span className={data.iconCSS}>{data.icon}</span>}
            <span className="text-sm">{data.title}</span>
          </div>
        ))}
      </div>
      {/* </article> */}
    </Card>
  );
};
const TechnicalToolkit = () => {
  return (
    <Section id="" title="04 / TECHNICAL TOOLKIT" background="light">
      <TitleAndSubtitle
        title={
          <>
            The tools behind <span className="text-(--color-primary-light)">my work</span>.
          </>
        }
        subtitle="A combination of modern development technologies, software testing tools and professional
          technical skills."
      />
      <GridLayout gap={8}>
        {Toolkits.map((data) => (
          <ToolkitCard key={data.title} {...data} />
        ))}
      </GridLayout>

      {/* CTA */}
      <div className="flex justify-center">
        <SectionCTAButton href="/skills" text="View all skills" />
      </div>
    </Section>
  );
};

export default TechnicalToolkit;
