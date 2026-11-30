import "../App.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import firebase from "firebase";
import "firebase/auth";

function AppHome() {
  const navigate = useNavigate();
  const navigateToLogin = () => {
    navigate("/");
  };
  var [dados, setDados] = useState([]);

  useEffect(() => {
    firebase
      .firestore()
      .collection("User")
      .get()
      .then((retorno) => {
        var dados = [];

        retorno.forEach((item) => {
          dados.push({
            nome: item.data().nome,
            sobrenome: item.data().sobrenome,
            dataNasc: item.data().dataNasc,
          });
        });

        setDados(dados);
      });
  }, []);

  return (
    <div className="AppHome">
      <div className="App-Home-box">
        <header className="App-header">Informações do usuário</header>
        {dados.map((item, index) => (
          <div key={index}>
            <label className="App-label">Nome:</label>
            <h1 className="App-textfield-home">{item.nome}</h1>
            <label className="App-label">Sobrenome:</label>
            <h1 className="App-textfield-home">{item.sobrenome}</h1>
            <label className="App-label">Data de nascimento:</label>
            <h1 className="App-textfield-home">{item.dataNasc}</h1>
          </div>
        ))}
        <button className="App-button-Home" onClick={navigateToLogin}>
          voltar ao login
        </button>
      </div>
    </div>
  );
}

export default AppHome;
