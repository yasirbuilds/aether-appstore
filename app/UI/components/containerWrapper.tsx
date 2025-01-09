import { ReactNode } from "react";

export const ContainerWrapper = ({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
  id?: string;
}) => {
  return (
    <section
      className={`container px-4 md:px-24 mx-auto py-14 h-full ${className}`}
    >
      {children}
    </section>
  );
};
