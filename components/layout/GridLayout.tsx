import { ReactNode } from "react";

const columns = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-1 md:grid-cols-1",
};

const gaps = {
  4: "gap-4",
  8: "gap-8",
  12: "gap-12",
  16: "gap-16",
};

type GridLayoutProps = {
  children: ReactNode;
  numberOfColumns?: keyof typeof columns;
  gap?: keyof typeof gaps;
};

const GridLayout = ({ children, numberOfColumns = 2, gap = 8 }: GridLayoutProps) => {
  return <div className={`grid ${columns[numberOfColumns]} ${gaps[gap]}`}>{children}</div>;
};

export default GridLayout;
