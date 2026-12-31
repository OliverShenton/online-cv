import Section from "../layout/Section";
import TitleAndSubtitle from "../ui/TitleAndSubtitle";

const Secondment = () => {
  return (
    <Section id="about-secondment" background="light" title="04 / Technical Secondment">
      <TitleAndSubtitle
        title={
          <>
            Delivering quality{" "}
            <span className="text-(--color-primary-light)">through validation</span>.
          </>
        }
        subtitle="Hands-on experience validating complex systems, investigating defects and supporting the delivery of a major automation upgrade."
      />
    </Section>
  );
};

export default Secondment;
