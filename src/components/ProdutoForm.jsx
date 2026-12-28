import { useState } from "react";

const vazio = { nome: "", preco: "", descricao: "" };

export default function ProdutoForm({ onAdicionar }) {
  const [form, setForm] = useState(vazio);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome.trim() || !form.descricao.trim()) return;

    onAdicionar({ ...form, preco: Number(form.preco) });
    setForm(vazio);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required />
      <input name="preco" type="number" min="0" step="0.01" placeholder="Preço" value={form.preco} onChange={handleChange} required />
      <textarea name="descricao" placeholder="Descrição" value={form.descricao} onChange={handleChange} required />
      <button type="submit">Cadastrar</button>
    </form>
  );
}