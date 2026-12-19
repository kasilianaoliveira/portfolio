"use client";

import { useRef, useState } from "react";
import { ExternalArrow } from "../ExternalArrow";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  ["sobre", "Sobre mim"],
  ["trajetoria", "Trajetória"],
  ["tecnologias", "Tecnologias"],
  ["contato", "Contato"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="relative z-10 flex h-18 items-center justify-between border-b border-line tablet:h-23"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <a
        className="group gap-0 text-[1.18rem] font-semibold tracking-[-0.045em] tablet:text-[1.35rem]"
        href="#inicio"
        onClick={() => setOpen(false)}
      >
        <svg
          className="mr-2.5 text-accent motion-safe:transition-transform motion-safe:duration-450 motion-safe:group-hover:rotate-90 motion-safe:group-focus-visible:rotate-90"
          width="33"
          height="33"
          viewBox="0 0 40 40"
          fill="currentColor"
          aria-hidden
        >
          <path d="M20 0Q21 19 40 20Q21 21 20 40Q19 21 0 20Q19 19 20 0" />
          <path
            d="M6 6Q20 18 34 6Q22 20 34 34Q20 22 6 34Q18 20 6 6"
            opacity=".68"
          />
        </svg>
        kasiliana<span className="text-accent">.dev</span>
      </a>
      <button
        ref={toggle}
        className="-mr-2.5 flex cursor-pointer p-2.5 text-2xl tablet:hidden"
        aria-controls="nav"
        aria-expanded={open}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>
      <nav
        id="nav"
        aria-label="Principal"
        className={`items-center gap-5.5 text-[0.93rem] text-[#e0d9ed] tablet:flex desktop:gap-9 ${open ? "flex max-tablet:absolute max-tablet:inset-x-0 max-tablet:top-full max-tablet:flex-col max-tablet:rounded-[14px] max-tablet:border max-tablet:border-line max-tablet:bg-[#1c0b34] max-tablet:p-6 max-tablet:motion-safe:animate-arrive" : "hidden"}`}
      >
        {links.map(([id, label]) => (
          <a
            className="group last:rounded-full last:border last:border-[#ba95f685] last:px-4.75 last:py-2 last:hover:bg-[#bb90ff18]"
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
          >
            {label}
            {id === "contato" && <ExternalArrow />}
          </a>
        ))}
      </nav>
    </header>
  );
}
