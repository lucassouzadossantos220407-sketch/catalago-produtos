export default function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <article className="card">
      <img src={imagem} alt={nome} />
      <h3>{nome}</h3>
      <p>{descricao}</p>
      <strong>
        {preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </strong>
    </article>
  );
}