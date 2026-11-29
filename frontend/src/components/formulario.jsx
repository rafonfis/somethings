function Formulario({
  titulo,
  setTitulo,
  artista,
  setArtista,
  ano,
  setAno,
  avaliacao,
  setAvaliacao,
  cadastrar,
}) {
  return (
    <form onSubmit={cadastrar}>
      <input
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        required
      />

      <input
        placeholder="Artista"
        value={artista}
        onChange={(e) => setArtista(e.target.value)}
        required
      />

      <input
        placeholder="Ano"
        value={ano}
        onChange={(e) => setAno(e.target.value)}
        step="1"
        type="number"
        required
      />

      <input
        placeholder="Avaliação"
        value={avaliacao}
        onChange={(e) => setAvaliacao(e.target.value)}
        type="number"
        step="0.1"
        required
      />

      <button type="submit">Cadastrar</button>
    </form>
  );
}

export default Formulario;