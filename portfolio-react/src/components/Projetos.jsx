const projetos = [
  {
    icone: "🌐",
    titulo: "Portfólio Pessoal",
    texto: "Meu primeiro projeto de portfólio desenvolvido para praticar HTML, CSS, organização de conteúdo e navegação entre seções.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    link: "Ver no GitHub →",
  },
  {
    icone: "🗄️",
    titulo: "To-do List",
    texto: "Projeto voltado para prática em Python, com foco em organização de listas e criação de um banco de dados simples utilizando SQLite.",
    tecnologias: ["Python", "SQLite"],
    link: "Ver no GitHub →",
  },
  {
    icone: "💻",
    titulo: "Projetos em desenvolvimento",
    texto: "Novos projetos estão sendo desenvolvidos enquanto avanço nos estudos de programação e desenvolvimento web.",
    tecnologias: ["JavaScript", "Python", "Node.js"],
    link: "Acompanhar no GitHub →",
  },
];

export default function Projetos() {
  return (
    <section id="projetos" className="section">
      <div className="section-title">
        <p>MEUS TRABALHOS</p>
        <h2>Projetos</h2>
      </div>

      <div className="projects">
        {projetos.map((p) => (
          <article className="project-card" key={p.titulo}>
            <div className="project-icon">{p.icone}</div>
            <div className="project-content">
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
              <div className="technologies">
                {p.tecnologias.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <a href="https://github.com/rkerledev" target="_blank" rel="noreferrer" className="project-link">
                {p.link}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}