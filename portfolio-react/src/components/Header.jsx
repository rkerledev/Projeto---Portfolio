export default function Header() {
  return (
    <header>
      <nav className="navbar">
        <h1 className="logo">RK<span></span></h1>
        <ul className="menu">
          <li><a href="#inicio">Início</a></li>
          <li><a href="#sobre">Sobre mim</a></li>
          <li><a href="#habilidades">Habilidades</a></li>
          <li><a href="#projetos">Projetos</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
}