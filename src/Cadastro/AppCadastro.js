import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../Firebase";
import firebase from "../Firebase";

function AppCadastro() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [dataNasc, setDataNasc] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [label, setLabel] = useState("");
  const navigate = useNavigate();
  const navigateToLogin = () => {
    navigate("/");
  };

  const gravar = async () => {
    await firebase.firestore().collection("User").add({
      nome: nome,
      sobrenome: sobrenome,
      dataNasc: dataNasc,
      email: email,
      senha: senha,
    });
  };

  const handleClick = async () => {
    if (
      nome !== "" &&
      sobrenome !== "" &&
      dataNasc !== "" &&
      email !== "" &&
      senha.length >= 6
    ) {
      await createUser(email, senha);
      await gravar();

      setLabel("Cadastro realizado com sucesso");
      navigate("/");
    } else {
      setLabel("Preencha todos os campos corretamente");
    }
  };

  return (
    <div className="AppCadastro">
      <div className="App-cadastro-box">
        <header className="App-header">Faça seu cadastro</header>
        <input
          className="App-textfield"
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          className="App-textfield"
          type="text"
          placeholder="Sobrenome"
          value={sobrenome}
          onChange={(e) => setSobrenome(e.target.value)}
        />
        <input
          className="App-textfield"
          type="date"
          value={dataNasc}
          onChange={(e) => setDataNasc(e.target.value)}
        />
        <input
          className="App-textfield"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="App-textfield"
          type="text"
          placeholder="Senha (deve conter no mínimo 6 dígitos)"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <button className="App-voltar-button" onClick={navigateToLogin}>
          voltar a página de login
        </button>
        <button className="App-cadastrar-button" onClick={handleClick}>
          Cadastro
        </button>
        <label className="App-label-cadastro">{label}</label>
      </div>
    </div>
  );
}

export default AppCadastro;
