import { ReactNode } from "react";

export type Badge = {
  icon: ReactNode;
  iconCSS?: string;
  title: string;
};

export type Toolkit = {
  icon: ReactNode;
  title: string;
  description: string;
  badges: Badge[];
};
