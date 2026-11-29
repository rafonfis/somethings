function Resumo({ resumo }) {
  return (
    <p>
      <strong>Total de Álbuns:</strong> {resumo.total} |{" "}
      <strong>Média das Avaliações:</strong> {resumo.media_avaliacao} |{" "}
      <strong>Melhor Álbum:</strong> {resumo.melhor}
    </p>
  );
}

export default Resumo;
