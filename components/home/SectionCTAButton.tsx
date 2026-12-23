import { GoArrowRight } from "react-icons/go";
import Link from "next/link";
import { ReactNode } from "react";

type SectionCTAButtonProps = {
  href: string;
  text: string;
  iconBefore?: ReactNode;
};

const SectionCTAButton = ({ href, text, iconBefore }: SectionCTAButtonProps) => {
  return (
    <Link
      href={href}
      className="flex gap-2 items-center group w-fit px-6 py-3 rounded-md border border-(--color-primary) hover:bg-(--color-surface) text-(--color-primary) transition-all duration-500">
      {iconBefore && <span className="text-lg">{iconBefore}</span>}
      <span>{text}</span>
      <GoArrowRight className="group-hover:translate-x-1 transition-all duration-500" />
    </Link>
  );
};

export default SectionCTAButton;
