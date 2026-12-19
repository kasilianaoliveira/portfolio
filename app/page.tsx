import { About } from "./components/About";
import { Career } from "./components/Career";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroIntro } from "./components/HeroIntro";
import { Skills } from "./components/Skills";

export default function Home() {
  return (
    <div
      className="mx-auto w-[89%] max-w-280 tablet:w-[90%] desktop:w-[86%]"
      id="inicio"
    >
      <Header />
      <main>
        <HeroIntro />
        <About />
        <Career />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
