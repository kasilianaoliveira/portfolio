import Image from "next/image";
import { FiArrowDown, FiGithub, FiLinkedin } from "react-icons/fi";
import photo from "../../assets/me.png";

const spark =
  "origin-center [transform-box:fill-box] motion-safe:animate-twinkle even:[animation-delay:-1.5s] nth-3:[animation-delay:-0.8s]";

function Portrait() {
  return (
    <div className="relative row-start-1 mx-auto mb-2.5 grid w-[min(68vw,275px)] place-items-center text-[#bc91ff] motion-safe:animate-arrive tablet:row-auto tablet:m-0 tablet:w-full">
      <svg className="w-full" viewBox="0 0 480 440" aria-hidden>
        <defs>
          <path
            id="spark"
            d="M0 -18Q1 -1 14 0Q1 1 0 18Q-1 1 -14 0Q-1 -1 0 -18"
          />
        </defs>
        <g fill="none" stroke="currentColor">
          <circle cx="240" cy="220" r="161" opacity=".45" />
          <circle
            cx="240"
            cy="220"
            r="189"
            strokeDasharray="2 7"
            opacity=".6"
          />
          <ellipse
            cx="240"
            cy="220"
            rx="250"
            ry="94"
            transform="rotate(-31 240 220)"
            opacity=".65"
          />
        </g>
        <g fill="currentColor">
          <use
            className={spark}
            href="#spark"
            transform="translate(101 98) scale(1.2)"
          />
          <use
            className={spark}
            href="#spark"
            transform="translate(70 124) scale(.45)"
          />
          <use
            className={spark}
            href="#spark"
            transform="translate(399 322) scale(.85)"
          />
          <use
            className={spark}
            href="#spark"
            transform="translate(410 298) scale(.35)"
          />
          <g className="origin-center motion-safe:animate-orbit">
            <circle cx="343" cy="96" r="4" />
            <circle cx="429" cy="220" r="3" />
          </g>
          <g transform="rotate(-31 240 220)">
            <ellipse
              className="motion-safe:animate-travel"
              cx="240"
              cy="220"
              rx="250"
              ry="94"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray=".01 99.99"
            />
          </g>
        </g>
      </svg>
      <Image
        className="absolute h-auto w-[61%] [clip-path:circle(46%_at_49%_50%)]"
        src={photo}
        alt="Kasiliana Oliveira"
        priority
      />
    </div>
  );
}

const action =
  "inline-flex items-center justify-center rounded-full motion-safe:transition motion-safe:duration-250 motion-safe:hover:-translate-y-0.75 motion-safe:focus-visible:-translate-y-0.75";
const social = `${action} size-11 border border-[#d5b5ff4d] text-[21px] tablet:size-12`;

export function HeroIntro() {
  return (
    <section className="grid grid-cols-1 items-center pt-2.5 pb-9.5 text-center tablet:grid-cols-[61%_39%] tablet:py-11.5 tablet:text-left">
      <div>
        <p className="flex items-center justify-center gap-3 font-mono text-[0.7rem] leading-[1.6] font-medium tracking-[0.13em] text-accent uppercase motion-safe:animate-arrive tablet:justify-start tablet:text-[0.81rem] tablet:before:h-px tablet:before:w-8 tablet:before:bg-current">
          Desenvolvedora Full Stack
        </p>
        <h1 className="mt-3 mb-4 text-[min(10.3vw,3.5rem)] leading-[1.11] font-semibold tracking-[-0.065em] motion-safe:animate-arrive motion-safe:[animation-delay:90ms] tablet:mt-4.5 tablet:mb-5 tablet:text-[clamp(3rem,5.65vw,4.65rem)]">
          Kasiliana{" "}
          <span className="bg-[linear-gradient(105deg,#dabaff,#ab73ff)] bg-clip-text text-transparent">
            Oliveira
          </span>
        </h1>
        <p className="mx-auto max-w-[530px] text-[#cec5dd] motion-safe:animate-arrive motion-safe:[animation-delay:180ms] tablet:mx-0 tablet:w-[94%] tablet:text-[1.05rem] desktop:text-[1.15rem]">
          Há mais de 4 anos desenvolvo aplicações web. Uma das minhas partes
          favoritas do trabalho é investigar o que deixa uma interface lenta e
          torná-la mais rápida.
        </p>
        <div className="mt-5.75 flex items-center justify-center gap-2.25 motion-safe:animate-arrive motion-safe:[animation-delay:270ms] tablet:mt-7.75 tablet:justify-start tablet:gap-3">
          <a
            className={`${action} group h-11 gap-3 bg-accent px-4.25 text-[0.97rem] font-semibold text-[#19072d] hover:bg-[#dbc1ff] hover:text-[#19072d] tablet:mr-1.5 tablet:h-12 tablet:px-5.75`}
            href="#sobre"
          >
            Sobre mim{" "}
            <FiArrowDown className="text-[19px] motion-safe:transition-transform motion-safe:group-hover:translate-y-1 motion-safe:group-focus-visible:translate-y-1" />
          </a>
          <a
            className={social}
            href="https://github.com/kasilianaoliveira"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a
            className={social}
            href="https://www.linkedin.com/in/kasiliana-oliveira/"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
        </div>
      </div>
      <Portrait />
    </section>
  );
}
