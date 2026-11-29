function Lista({ albuns, busca, setBusca }) {
  return (
    <div>
      <h2>Álbuns Cadastrados</h2>

      <input
        placeholder="Buscar álbum por título..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ marginBottom: "15px" }}
      />

      {albuns.length === 0 ? (
        <p>Nenhum item encontrado</p>
      ) : (
        <ul>
          {albuns.map((album) => (
            <li key={album.id}>
              <strong>{album.titulo}</strong> - {album.artista} ({album.ano}) - Avaliação: {album.avaliacao}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Lista;
