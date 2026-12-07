const hobbies = [
  { icone: "🥋", titulo: "Jiu-jitsu", texto: "Disciplina, constância e evolução." },
  { icone: "🎮", titulo: "Games", texto: "Meu lado competitivo e criativo." },
  { icone: "📷", titulo: "Fotografia", texto: "Uma forma de explorar minha criatividade." },
  { icone: "💻", titulo: "Tecnologia", texto: "Curiosidade e vontade de aprender." },
];

export default function Hobbies() {
  return (
    <section className="section hobbies-section">
      <div className="section-title">
        <p>ALÉM DA TECNOLOGIA</p>
        <h2>Um pouco sobre mim</h2>
      </div>

      <div className="hobbies">
        {hobbies.map((h) => (
          <div className="hobby" key={h.titulo}>
            <span>{h.icone}</span>
            <h3>{h.titulo}</h3>
            <p>{h.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}