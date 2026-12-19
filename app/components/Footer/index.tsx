import { FiArrowUp } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-line py-6.5 text-[0.74rem] text-muted tablet:text-[0.87rem]">
      <span>© {new Date().getFullYear()} Kasiliana Oliveira</span>
      <a href="#inicio">
        Voltar ao topo <FiArrowUp />
      </a>
    </footer>
  );
}
