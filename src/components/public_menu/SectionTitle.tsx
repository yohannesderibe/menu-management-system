import type { FC, ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  action?: ReactNode;
}

const SectionTitle: FC<SectionTitleProps> = ({ title, action }) => (
  <div className="flex justify-between items-center mt-2">
    <h2 className="text-base font-semibold text-gray-800">{title}</h2>
    {action && <div>{action}</div>}
  </div>
);

export default SectionTitle;
