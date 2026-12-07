import Header from "./components/Header";
import Hero from "./components/hero";
import Sobre from "./components/Sobre";
import Habilidades from "./components/habilidades";
import Projetos from "./components/Projetos";
import Hobbies from "./components/Hobbies";
import Contato from "./components/Contato";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Habilidades />
        <Projetos />
        <Hobbies />
        <Contato />
      </main>
      <Footer />
    </>
  );
}