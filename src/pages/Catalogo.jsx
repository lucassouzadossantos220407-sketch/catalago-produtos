import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";
import ProdutoForm from "../components/ProdutoForm";

const imagemPadrao = "https://placehold.co/300x200?text=Produto";

const mock = [
  { id: 1, nome: "Teclado", preco: 150, descricao: "Teclado mecânico", imagem: imagemPadrao },
  { id: 2, nome: "Mouse", preco: 80, descricao: "Mouse sem fio", imagem: imagemPadrao },
];

export default function Catalogo() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProdutos(mock);
      setCarregando(false);
    }, 1500);

    return () => clearTimeout(timer); // limpa o timer se o componente sair da tela
  }, []); // [] = executa quando o componente é montado

  function adicionar(novo) {
    setProdutos((atuais) => [
      ...atuais,
      { ...novo, id: crypto.randomUUID(), imagem: imagemPadrao },
    ]);
  }

  if (carregando) return <p>Carregando...</p>;

  return (
    <main>
      <h1>Catálogo de Produtos</h1>
      <ProdutoForm onAdicionar={adicionar} />
      <section className="grade">
        {produtos.map((p) => (
          <ProdutoCard key={p.id} {...p} />
        ))}
      </section>
    </main>
  );
}