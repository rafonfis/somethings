import { useState, useEffect } from "react";
import "./App.css";
import Resumo from "./components/resumo";
import Formulario from "./components/formulario";
import Lista from "./components/lista";

const API = "http://127.0.0.1:8000/api/albuns/";

function App() {
  const [albuns, setAlbuns] = useState([]);
  const [resumo, setResumo] = useState({ total: 0, media_avaliacao: 0, melhor: "-" });
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");
  const [ano, setAno] = useState("");
  const [avaliacao, setAvaliacao] = useState("");
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");

  function carregarAlbuns() {
    fetch(API)
      .then((res) => res.json())
      .then((dados) => setAlbuns(dados));

    fetch(`${API}resumo/`)
      .then((res) => res.json())
      .then((dados) => setResumo(dados));
  }

  useEffect(() => {
    carregarAlbuns();
  }, []);

  function cadastrar(evento) {
    evento.preventDefault();

    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo,
        artista,
        ano: Number(ano),
        avaliacao: Number(avaliacao),
      }),
    })
      .then(async (res) => {
        const dados = await res.json();

        if (!res.ok) {
          setErro(dados.erro || "Erro ao cadastrar álbum.");
          return;
        }

        setErro("");
        setTitulo("");
        setArtista("");
        setAno("");
        setAvaliacao("");
        carregarAlbuns();
      });
  }

  const albunsFiltrados = albuns.filter((album) =>
    album.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="pagina">
      <h1>Cadastro de Álbuns</h1>

      <Resumo resumo={resumo} />

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <Formulario
        titulo={titulo}
        setTitulo={setTitulo}
        artista={artista}
        setArtista={setArtista}
        ano={ano}
        setAno={setAno}
        avaliacao={avaliacao}
        setAvaliacao={setAvaliacao}
        cadastrar={cadastrar}
      />

      <Lista
        albuns={albunsFiltrados}
        busca={busca}
        setBusca={setBusca}
      />

    </div>
  );
}

export default App;