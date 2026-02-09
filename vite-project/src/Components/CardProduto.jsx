import "/src/CSS/cardProduto.css";

function CardProduto() {
  return (
    <div className="card-product">
      <img
        src="https://imgs.casasbahia.com.br/55066186/1g.jpg?imwidth=500alt="
        className="card-image"
      />
      <h3 className="card-title">Produto Selecionados</h3>
      <span className="card-price">R$ 199.90</span>
      <button className="card-button">comprar</button>
    </div>
  );
}

export default CardProduto;
