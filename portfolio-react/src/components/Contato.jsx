import { useState } from "react";

export default function Contato() {
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState({ texto: "", tipo: "" });

  async function enviar(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setEnviando(true);
    setStatus({ texto: "", tipo: "" });

    try {
      const response = await fetch("https://formspree.io/f/mljdbejd", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus({ texto: "✅ Mensagem enviada com sucesso! Obrigada pelo contato.", tipo: "success" });
        form.reset();
      } else {
        setStatus({ texto: "❌ Não foi possível enviar a mensagem. Tente novamente.", tipo: "error" });
      }
    } catch {
      setStatus({ texto: "❌ Ocorreu um erro. Verifique sua conexão e tente novamente.", tipo: "error" });
    }

    setEnviando(false);
  }

  return (
    <section id="contato" className="section contact-section">
      <div className="section-title">
        <p>VAMOS CONVERSAR?</p>
        <h2>Entre em contato</h2>
      </div>

      <div className="contact">
        <div className="contact-text">
          <h3>Vamos criar algo juntos?</h3>
          <p>Estou aberta a oportunidades, projetos e conexões na área de tecnologia.</p>
          <div className="socials">
            <a href="https://github.com/rkerledev" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/rayangellakerle12/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <form id="contact-form" onSubmit={enviar}>
          <label htmlFor="nome">Nome</label>
          <input type="text" id="nome" name="nome" placeholder="Seu nome" required />

          <label htmlFor="email">E-mail</label>
          <input type="email" id="email" name="email" placeholder="seu@email.com" required />

          <label htmlFor="mensagem">Mensagem</label>
          <textarea id="mensagem" name="mensagem" rows={5} placeholder="Digite sua mensagem" required />

          <button type="submit" disabled={enviando}>
            {enviando ? "Enviando..." : "Enviar mensagem"}
          </button>
          <p id="form-status" className={status.tipo}>{status.texto}</p>
        </form>
      </div>
    </section>
  );
}