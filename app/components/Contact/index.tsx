import { ExternalArrow } from "../ExternalArrow";
import { Section } from "../Section";

export function Contact() {
  return (
    <Section id="contato" number="04" title="Vamos conversar?">
      <div className="reveal flex flex-wrap items-center gap-4 pt-8 pb-9.5 text-[0.86rem] tablet:gap-5.5 tablet:pb-17.5 tablet:text-base tablet:leading-[1.65]">
        <a
          className="group mr-auto w-full text-[clamp(1rem,2.2vw,1.65rem)] text-accent tablet:w-auto"
          href="mailto:kasilianaoliveira@gmail.com"
        >
          kasilianaoliveira@gmail.com <ExternalArrow />
        </a>
        <a
          className="group [&_svg]:text-accent"
          href="https://www.linkedin.com/in/kasiliana-oliveira/"
        >
          LinkedIn <ExternalArrow />
        </a>
        <a
          className="group [&_svg]:text-accent"
          href="https://github.com/kasilianaoliveira"
        >
          GitHub <ExternalArrow />
        </a>
        <a
          className="group [&_svg]:text-accent"
          href="https://www.instagram.com/kasiliana.dev/"
        >
          Instagram <ExternalArrow />
        </a>
      </div>
    </Section>
  );
}
