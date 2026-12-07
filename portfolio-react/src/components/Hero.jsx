const codigo = `const ray = {
    foco: "Tecnologia",
    estudando: [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "SQLite"
    ],
    objetivo: "Desenvolver soluções"
};

console.log("Olá, mundo! 🚀");`;

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-text">
        <p className="hello">Olá, eu sou a Ray 👋</p>
        <h2>
          Tecnologia, criatividade
          <span>e desenvolvimento.</span>
        </h2>
        <p className="description">
          Estudante de tecnologia e desenvolvedora full stack em formação,
          transformando aprendizado em projetos e soluções.
        </p>
        <div className="buttons">
          <a href="#projetos" className="button primary">Ver meus projetos</a>
          <a href="https://github.com/rkerledev" target="_blank" rel="noreferrer" className="button secondary">
            GitHub
          </a>
        </div>
      </div>

      <div className="hero-card">
        <div className="code-window">
          <div className="code-top">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <pre><code>{codigo}</code></pre>
        </div>
      </div>
    </section>
  );
}