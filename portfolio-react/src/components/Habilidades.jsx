const habilidades = [
  { icone: "🌐", titulo: "Front-end", texto: "HTML5 • CSS3 • JavaScript" },
  { icone: "⚙️", titulo: "Back-end", texto: "Node.js • Python" },
  { icone: "🗄️", titulo: "Banco de dados", texto: "SQLite" },
  { icone: "🔧", titulo: "Ferramentas", texto: "Git • GitHub • VS Code" },
];

export default function Habilidades() {
  return (
    <section id="habilidades" className="section skills-section">
      <div className="section-title">
        <p>O QUE ESTOU ESTUDANDO</p>
        <h2>Habilidades</h2>
      </div>

      <div className="skills">
        {habilidades.map((h) => (
          <div className="skill-card" key={h.titulo}>
            <span>{h.icone}</span>
            <h3>{h.titulo}</h3>
            <p>{h.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}