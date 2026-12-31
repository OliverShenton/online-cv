import { ReactNode } from "react";

type TitleAndSubtitleProps = {
  title: ReactNode;
  secondTitle?: string;
  subtitle?: string;
};

const TitleAndSubtitle = ({ title = "", secondTitle, subtitle }: TitleAndSubtitleProps) => {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h2 className="fontHeading font-semibold text-3xl md:text-5xl">{title}</h2>
        {secondTitle && (
          <p className="fontHeading font-semibold text-3xl md:text-5xl text-(--color-primary-light)">
            {secondTitle}
          </p>
        )}
      </div>
      {subtitle && <p className="mutedText text-base md:text-xl">{subtitle}</p>}
    </div>
  );
};

export default TitleAndSubtitle;
