import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, number, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className={number === "01" ? "mt-3" : "mt-13.5 tablet:mt-21"}
    >
      <h2 className="reveal flex items-center gap-2.5 border-b border-line pb-4.5 text-[1.34rem] leading-[1.3] font-[550] tracking-[-0.035em] tablet:gap-4 tablet:pb-5.5 tablet:text-[1.75rem] tablet:leading-[1.65]">
        <span className="rounded-[7px] bg-[#b280ff1c] px-2.25 py-0.75 font-mono text-[0.81rem] leading-[1.6] font-medium tracking-normal text-accent">
          {number}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
