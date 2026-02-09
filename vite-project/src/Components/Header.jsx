import React from "react";

function Header() {
  return (
    <header className="header-style">
      <div className=" header-logo-container">
        <span className="logo-image">Logo tipo</span>
        <span className="logo-text">Loja virtual</span>
      </div>

      <nav className="nav-menu">
        <a href="#inicio" className="nav-link">
          {""}
          inicio
        </a>
        <a href="#sobre" className="nav-link">
          {""}
          sobre
        </a>
        <a href="#produtos" className="nav-link">
          {""}
          produtos
        </a>
        <a href="#contato" className="nav-link">
          {""}
          contato
        </a>
      </nav>
    </header>
  );
}
export default Header;
