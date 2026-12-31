// Imports

import { LuBriefcaseBusiness, LuCircleCheck } from "react-icons/lu";
import Section from "../layout/Section";
import Hr from "../layout/Hr";
import Card from "../ui/Card";
import TitleAndSubtitle from "../ui/TitleAndSubtitle";

import { employment, achievements, Achievement } from "@/data/experience";

// Styles

const styles = {
  heading: "font-technical uppercase text-(--color-primary-light)",
  tag: "text-xs md:text-sm border border-(--color-muted) rounded-lg px-2 py-1 bg-(--color-elevated)",
};

// Subcomponents

const EmploymentCard = () => {
  const { overview, roleTags, responsibilities } = employment;

  return (
    <Card background="medium" padding={8} gap={4}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4">
          <span className="p-4 rounded-lg bg-(--color-elevated) shrink-0">
            <LuBriefcaseBusiness className="text-2xl text-(--color-primary-light)" />
          </span>

          <div className="flex items-center justify-between w-full">
            <div className="space-y-2">
              <p className="font-bold text-xl">{employment.jobRole}</p>
              <p className="text-(--color-primary-light)">{employment.jobLocation}</p>
            </div>
            <div className="bg-(--color-success)/25 px-2 py-1 rounded-full">
              <p className="text-(--color-success) text-xs">● Current role</p>
            </div>
          </div>
        </div>
        <p className="text-(--color-muted) text-sm">{employment.jobTime}</p>
      </div>

      <Hr />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 leading-7">
        {/* Role overview */}

        <div className="space-y-8">
          <h3 className={styles.heading}>Role overview</h3>

          {overview.map((paragraph) => (
            <p key={paragraph} className="text-(--color-muted)">
              {paragraph}
            </p>
          ))}

          <div className="flex flex-wrap gap-4">
            {roleTags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Key responsibilities */}

        <div className="space-y-4">
          <h3 className={styles.heading}>Key responsibilities</h3>

          {responsibilities.map(({ title, description }) => (
            <div key={title} className="flex items-center gap-4">
              <LuCircleCheck className="shrink-0 text-(--color-primary-light)" aria-hidden="true" />

              <div className="space-y-2">
                <h4 className="font-semibold">{title}</h4>
                <p className="text-sm text-(--color-muted)">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

const AchievementCard = ({ icon, title, subtitle, description }: Achievement) => (
  <Card background="medium" padding={8} gap={2}>
    <div className="text-(--color-primary-light) text-3xl">{icon}</div>
    <h3 className="text-(--color-primary-light) text-xl font-semibold font-technical">{title}</h3>
    <p className="font-semibold">{subtitle}</p>
    <p className="text-sm text-(--color-muted)">{description}</p>
  </Card>
);

// Main component

const Experience = () => (
  <Section
    id="about-professional-experience"
    background="dark"
    title="03 / Professional experience">
    <TitleAndSubtitle
      title={
        <>
          Experience beyond <span className="text-(--color-primary-light)">the code</span>.
        </>
      }
      subtitle="Bringing precision, accountability and technical problem-solving from a regulated professional environment."
    />

    <EmploymentCard />

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {achievements.map((achievement) => (
        <AchievementCard key={achievement.title} {...achievement} />
      ))}
    </div>
  </Section>
);

export default Experience;
