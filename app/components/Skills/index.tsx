import { Section } from "../Section";

const groups = [
  ["Frontend", "React, TypeScript, Next.js, TanStack Query, Zustand"],
  ["Interfaces", "Tailwind CSS, Storybook, Ant Design, shadcn/ui"],
  ["Backend", "Python, FastAPI, Node.js, NestJS, GraphQL"],
  [
    "Dados e infraestrutura",
    "PostgreSQL, SQLAlchemy, Redis, RabbitMQ, Docker, Linux",
  ],
  ["Testes", "Vitest, Testing Library, Cypress, Jest, Pytest"],
  ["IA em estudo", "LLMs, LangChain, RAG, agentes e bancos vetoriais"],
];

export function Skills() {
  return (
    <Section id="tecnologias" number="03" title="Tecnologias">
      <dl>
        {groups.map(([group, tools]) => (
          <div
            key={group}
            className="reveal grid grid-cols-1 gap-1 border-b border-line py-4.5 tablet:grid-cols-[27%_1fr] tablet:gap-0"
          >
            <dt className="font-medium">{group}</dt>
            <dd className="text-muted">{tools}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
