import { Section } from "../Section";
import { Desk } from "./Desk";

export function About() {
  return (
    <Section id="sobre" number="01" title="Sobre mim">
      <div className="grid grid-cols-1 items-center gap-4.5 pt-5 leading-[1.75] text-[#d9d0e8] tablet:grid-cols-[1.45fr_1fr] tablet:gap-[6%] tablet:pt-8 tablet:text-[1.06rem]">
        <div className="space-y-4">
          <p className="reveal">
            Quando ganhei meu primeiro computador, quis experimentar de tudo.
            Brinquei com design, fiz meu primeiro site e até gravei tutoriais
            pro YouTube. Ainda hoje, meu jeito favorito de aprender é{" "}
            <strong className="font-[550] text-[#d4baff]">
              construir alguma coisa.
            </strong>
          </p>
          <p className="reveal">
            Depois, me formei em Sistemas de Informação na UFC, em Quixadá. Hoje
            estou estudando IA e aprendendo a criar assistentes que respondem a
            perguntas com base em documentos.
          </p>
          <p className="reveal">
            Fora do código,{" "}
            <strong className="font-[550] text-[#d4baff]">
              sou ciclista e amo pedalar.
            </strong>{" "}
            Gosto de competir e, a cada treino, tento melhorar um pouquinho.
          </p>
        </div>
        <Desk />
      </div>
    </Section>
  );
}
