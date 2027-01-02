import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Accueil from "./pages/Accueil";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import "./App.css"
import Compte from "./pages/Compte"

function App() {
  return (
    <BrowserRouter>
      {/* Menu : visible sur toutes les pages */}
      <header>
        <Link to="/" className="logo">Banque 213</Link>
        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/connexion">Connexion</Link>
          <Link to="/inscription" className="bouton">Ouvrir un compte</Link>
        </nav>
      </header>

      {/* Chaque adresse affiche une page */}
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/compte" element={<Compte />} />
      </Routes>

      {/* Bas de page */}
      <footer>
        <div>
          <strong className="logo">Banque 213</strong>
          <p>Site fictif créé pour un labo de sécurité.</p>
        </div>
        <div className="footer-liens">
          <Link to="/">Accueil</Link>
          <Link to="/connexion">Connexion</Link>
          <Link to="/inscription">Ouvrir un compte</Link>
        </div>
      </footer>
    </BrowserRouter>
  );
}

export default App