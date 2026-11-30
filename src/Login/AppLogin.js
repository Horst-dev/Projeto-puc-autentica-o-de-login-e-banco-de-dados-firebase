import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import firebase from "../Firebase";

function AppLogin() {
  const navigate = useNavigate();
  const navigateToCadastro = () => {
    navigate("/cadastro");
  };
  const navigateToHome = () => {
    navigate("/home");
  };
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [label, setLabel] = useState("");
  const handleClick = async () => {
    try {
      await firebase.auth().signInWithEmailAndPassword(email, password);
      console.log("Login successful");
      setLabel("Login realizado com sucesso");
      navigateToHome();
    } catch {
      console.log("Login failed");
      setLabel("Email ou senha incorretos");
    }
  };

  return (
    <div className="AppLogin">
      <div className="App-login-box">
        <header className="App-header">Faça seu login</header>
        <input
          className="App-textfield"
          type="text"
          placeholder="Email"
          onClick={() => setEmail("")}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="App-textfield"
          type="text"
          placeholder="Senha"
          onClick={() => setPassword("")}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="App-login-buttons">
          <button className="App-logar-button" onClick={navigateToCadastro}>
            Cadastro
          </button>

          <button className="App-login-button" onClick={handleClick}>
            Login
          </button>
        </div>
        <label className="App-label" type="text">
          {label}
        </label>
      </div>
    </div>
  );
}

export default AppLogin;
