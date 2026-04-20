import { useState } from "react";

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="header">
      <div className="logo">Ramnsés</div>

      <nav className={menuAberto ? "nav active" : "nav"}>
        <a href="#sobre">Sobre mim</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
      </nav>

      <button 
        className="menu-btn"
        onClick={() => setMenuAberto(!menuAberto)}
      >
        ☰
      </button>
    </header>
  );
}

export default Header;