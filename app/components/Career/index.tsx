import { Timeline } from "./Timeline";
import { formation } from "../Formation";
import { Section } from "../Section";

const jobs = [
  {
    date: "fev 2024 — jun 2026",
    category: "Trabalho",
    name: "GREAT",
    role: "Desenvolvedora Full Stack",
    details: [
      "Estruturei interfaces em React e TypeScript com componentes reutilizáveis, TanStack Query e o Design System Gov.br.",
      "Desenvolvi APIs com FastAPI, SQLAlchemy e PostgreSQL e integrei Keycloak, MinIO e Bonita para autenticação, armazenamento e gestão de processos.",
      "Elevei a nota de performance no Lighthouse de 50 para 90 ao reduzir renderizações e otimizar o carregamento de componentes e imagens. Com ajustes de metadados e renderização, a nota de SEO passou de 40 para 100.",
      "Ampliei a cobertura de testes do frontend de 50% para 85% com Vitest e Testing Library.",
    ],
  },
  {
    date: "fev 2022 — jan 2024",
    category: "Trabalho",
    name: "VTEX Lab",
    role: "Desenvolvedora de Software",
    details: [
      "Desenvolvi aplicações em React e TypeScript e integrei serviços no ecossistema VTEX IO.",
      "Construí e mantive APIs com Node.js, GraphQL e bancos NoSQL.",
      "Implementei testes unitários, de integração e de ponta a ponta com Jest e Cypress.",
    ],
  },
];

const slide = "motion-safe:data-visible:animate-slide";

function TimelineMarker() {
  return (
    <div
      aria-hidden
      className="absolute top-[37px] left-[9px] h-[calc(100%+1px)] w-0.5 tablet:top-[49px] tablet:left-[23%]"
    >
      <div className="h-full origin-top bg-linear-to-b from-[#bb8aff] via-[#8251d6] to-[#bb8aff] group-last:hidden trace-on-scroll" />
      <div className="absolute -top-1.5 -left-1.25 size-3 rounded-full bg-[#d7baff] shadow-[0_0_0_5px_#261040,0_0_20px_#a05cff] motion-safe:group-data-visible:animate-marker" />
    </div>
  );
}

export function Career() {
  return (
    <Section id="trajetoria" number="02" title="Experiência e formação">
      <Timeline>
        {[...jobs, ...formation].map((item) => (
          <article
            key={item.name}
            data-reveal
            className="group relative grid grid-cols-1 gap-1 border-b border-line py-6.25 pl-8 tablet:grid-cols-[27%_1fr] tablet:gap-0 tablet:py-8 tablet:pl-0"
          >
            <TimelineMarker />
            <div
              data-reveal
              className={`${slide} mb-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[0.81rem] leading-[1.6] font-medium text-muted [--offset:-85px] tablet:mb-0 tablet:block tablet:pt-1.25`}
            >
              {item.date}
              <span
                className={`table rounded-full px-2.75 py-0.5 font-sans text-[0.79rem] tablet:mt-2.25 ${item.category === "Trabalho" ? "bg-[#a26aff26] text-[#d3b4ff]" : "bg-[#ffffff12]"}`}
              >
                {item.category}
              </span>
            </div>
            <div>
              <h3
                data-reveal
                className={`${slide} text-[1.3rem] font-[550] tracking-tight`}
              >
                {item.name}
              </h3>
              <p
                data-reveal
                className={`${slide} text-muted`}
                style={{ animationDelay: "65ms" }}
              >
                {item.role}
              </p>
              <ul className="max-w-[69ch] text-[#e1d9ed]">
                {item.details.map((detail, index) => (
                  <li
                    key={detail}
                    data-reveal
                    style={{ animationDelay: `${100 + index * 65}ms` }}
                    className={`${slide} relative mt-2.25 pl-5.25 first:mt-4 before:absolute before:left-0 before:text-accent before:content-['–']`}
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </Timeline>
    </Section>
  );
}
