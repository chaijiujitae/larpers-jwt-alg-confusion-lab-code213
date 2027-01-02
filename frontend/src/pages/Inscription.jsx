import { useState } from "react"; // AJOUT
import { Link } from "react-router-dom";

function Inscription() {
  // AJOUT : ce que l'utilisateur écrit, et le message à afficher
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // AJOUT : quand on clique sur "Créer mon compte"
  async function creerCompte(e) {
    e.preventDefault(); // empêche la page de se recharger

    // On envoie le nom et le mot de passe à Express
    const reponse = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    // On affiche la réponse du serveur
    const data = await reponse.json();
    setMessage(data.message);
  }

  return (
    <div className="page-formulaire">
      <form onSubmit={creerCompte}>
        <h2>Ouvrir un compte</h2>

        <label htmlFor="nom">Nom d'utilisateur</label>
        <input id="nom" type="text" required
          value={username} onChange={(e) => setUsername(e.target.value)} />

        <label htmlFor="motdepasse">Mot de passe</label>
        <input id="motdepasse" type="password" required
          value={password} onChange={(e) => setPassword(e.target.value)} />

        <button className="bouton">Créer mon compte</button>

        {/* AJOUT : message du serveur */}
        <p>{message}</p>
        <p>Déjà client ? <Link to="/connexion">Connectez-vous</Link></p>
      </form>
    </div>
  );
}

export default Inscription