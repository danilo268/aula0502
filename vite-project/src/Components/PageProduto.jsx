import React from "react";
import CardProduto from "./CardProduto.jsx";
import "/src/CSS/pageproduto.css";

function PageProduto() {
  return (
    <div>
      <div id="produtos" className="pageproduto-container">
        <h2 className="section-title-center">Catálogo de Produtos </h2>
        <div className="card-list-container">
          <CardProduto />
          <CardProduto />
          <CardProduto />
        </div>
      </div>
    </div>
  );
}

export default PageProduto;
