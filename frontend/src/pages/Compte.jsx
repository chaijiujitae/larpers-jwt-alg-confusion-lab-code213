import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Compte() {
  const [compte, setCompte] = useState(null);
  const [flag, setFlag] = useState("");
  const [utilisateurs, setUtilisateurs] = useState([]);
  const navigate = useNavigate();

  // Au chargement : on demande les infos du compte à Express
  useEffect(() => {
    async function charger() {
      const reponse = await fetch("/api/compte", {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") },
      })
      if (reponse.ok) {
        setCompte(await reponse.json());
      } else {
        navigate("/connexion")
      }
    }
    charger();
  }, [navigate]);

  // Ouvrir le coffre (le serveur refuse si on n'est pas admin)
  async function ouvrirCoffre() {
    const reponse = await fetch("/api/coffre", {
      headers: { Authorization: "Bearer " + localStorage.getItem("token") },
    });
    const data = await reponse.json();
    setFlag(reponse.ok ? data.flag : data.message);
  }

  // Charger la liste de tous les comptes (réservé à l'admin)
  async function chargerUtilisateurs() {
    const reponse = await fetch("/api/admin/users", {
      headers: { Authorization: "Bearer " + localStorage.getItem("token") },
    });
    if (reponse.ok) setUtilisateurs(await reponse.json());
  }

  function seDeconnecter() {
    localStorage.removeItem("token");
    navigate("/");
  }

  if (!compte) return <p style={{ textAlign: "center", padding: 60 }}>Chargement...</p>;

  return (
    <div className="tableau-bord">
      {/* Carte principale : les infos du compte */}
      <div className="ecran">
        <h2>Bonjour {compte.username}</h2>
        <p className="petit">Solde disponible</p>
        <p className="solde">{compte.solde} €</p>
        <div className="ligne"><span>Salaire</span><b className="plus">+ 1 850,00 €</b></div>
        <div className="ligne"><span>Courses</span><b>- 64,20 €</b></div>
        <div className="ligne"><span>Virement à Bob</span><b>- 120,00 €</b></div>
        <p className="petit">Type de compte : {compte.role}</p>
      </div>

      {/* Espace direction, visible SEULEMENT si le rôle est admin */}
      {compte.role === "admin" && (
        <div className="bloc-admin">
          <h3>Espace direction</h3>
          <p>Zone réservée à l'administration de la Banque 213.</p>

          <button className="bouton" onClick={ouvrirCoffre}>Ouvrir le coffre-fort</button>
          {flag && (
            <>
              {/* BLAGUE : photo surprise quand le coffre s'ouvre */}
              <img src="/public/photo_abderahman.jpeg" alt="Surprise" style={{ width: 180, borderRadius: 12, display: "block", margin: "16px auto 0" }} />
              <p className="flag">{flag}</p>
            </>
          )}

          {/* Voir tous les comptes de la banque */}
          <button className="bouton" style={{ marginTop: 14 }} onClick={chargerUtilisateurs}>
            Voir tous les comptes
          </button>
          {utilisateurs.length > 0 && (
            <div className="liste-comptes">
              <div className="compte-row entete">
                <span>Utilisateur</span><span>Rôle</span><span>Mot de passe</span>
              </div>
              {utilisateurs.map((u, i) => (
                <div className="compte-row" key={i}>
                  <span>{u.username}</span>
                  <span className="role">{u.role}</span>
                  <code>{u.password}</code>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <button className="bouton" onClick={seDeconnecter}>Se déconnecter</button>
    </div>
  );
}

export default Compte
