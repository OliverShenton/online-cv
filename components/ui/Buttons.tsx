import Link from "next/link";
import { ReactNode } from "react";

const buttonCSS = "py-3 px-6 rounded-md text-sm border transition-all duration-500 cursor-pointer";

const buttonColors = {
  primary: "bg-[#2563EB] hover:bg-[#1D4ED8] border-[#2563EB] hover:border-[#2563EB]",
  secondary: "bg-[#1E293B] hover:bg-[#334155]",
  outline:
    "hover:bg-[#1E293B] border-[#2563EB] hover:border-[#2563EB] text-(--color-primary-light)",
  ghost: "hover:bg-[#111827]",
};

type ButtonProps = {
  children: ReactNode;
  buttonColor: keyof typeof buttonColors;
  icon?: ReactNode;
  className?: string;
};

type ClassicButtonProps = ButtonProps & {
  onClick?: () => void;
  disabled?: any;
};

type LinkButtonProps = ButtonProps & {
  href: string;
};

export const ClassicButton = ({
  children,
  buttonColor = "primary",
  className = "",
  onClick,
  disabled,
}: ClassicButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${buttonCSS} ${buttonColors[buttonColor]} ${className}`}>
      {children}
      {/* {icon && { icon }} */}
    </button>
  );
};

export const LinkButton = ({
  children,
  buttonColor = "primary",
  href,
  className = "",
}: LinkButtonProps) => {
  return (
    <Link href={href} className={`${buttonCSS} ${buttonColors[buttonColor]} ${className}`}>
      {children}
      {/* {icon && { icon }} */}
    </Link>
  );
};
