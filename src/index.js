import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import AppCadastro from "./Cadastro/AppCadastro";
import AppLogin from "./Login/AppLogin";
import AppHome from "./Home/AppHome";
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(document.getElementById("root"));

const appRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLogin />} />
        <Route path="/cadastro" element={<AppCadastro />} />
        <Route path="/home" element={<AppHome />} />
      </Routes>
    </BrowserRouter>
  );
};

root.render(<React.StrictMode>{appRoutes()}</React.StrictMode>);

export default appRoutes;
reportWebVitals();
