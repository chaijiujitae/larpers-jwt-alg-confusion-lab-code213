import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Connexion() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // sert à changer de page

  // AJOUT : quand on clique sur "Se connecter"
  async function seConnecter(e) {
    e.preventDefault();

    const reponse = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await reponse.json();

    if (reponse.ok) {
      localStorage.setItem("token", data.token); // on garde le badge
      navigate("/compte"); // on va sur la page du compte
    } else {
      setMessage(data.message);
    }
  }

  return (
    <div className="page-formulaire">
      <form onSubmit={seConnecter}>
        <h2>Connexion</h2>

        <label htmlFor="nom">Nom d'utilisateur</label>
        <input id="nom" type="text" required
          value={username} onChange={(e) => setUsername(e.target.value)} />

        <label htmlFor="motdepasse">Mot de passe</label>
        <input id="motdepasse" type="password" required
          value={password} onChange={(e) => setPassword(e.target.value)} />

        <button className="bouton">Se connecter</button>
        <p>{message}</p>
        <p>Pas de compte ? <Link to="/inscription">Inscrivez-vous</Link></p>
      </form>
    </div>
  );
}

export default Connexion