import { Link } from "react-router-dom";

function Accueil() {
  return (
    <div>
      {/* 1. Grande zone : photo à gauche, texte à droite */}
      <main>
        <div className="texte">
          <h1>Votre argent, clair comme de l'eau.</h1>
          <p>Un compte, une carte et vos virements au même endroit. Ouvrez le vôtre en quelques minutes.</p>
          <Link to="/inscription" className="bouton">Ouvrir un compte</Link>
          <Link to="/connexion" className="lien-clair">J'ai déjà un compte</Link>
        </div>
      </main>

      {/* 2. Bande de chiffres clés */}
      <div className="confiance">
        <div className="stat"><b>250 000</b><span>clients en Algérie</span></div>
        <div className="stat"><b>120</b><span>agences</span></div>
        <div className="stat"><b>24/7</b><span>support en ligne</span></div>
        <div className="stat"><b>0 €</b><span>frais d'ouverture</span></div>
      </div>

      {/* 3. Les services */}
      <section>
        <h2 className="titre">Tout ce qu'il faut, rien de trop</h2>
        <div className="grille">
          <div className="case grande">
            <h3>Voyez où part votre argent</h3>
            <p>Vos dépenses de la semaine, jour par jour.</p>
            <div className="barres">
              <div className="barre h1"><span>L</span></div>
              <div className="barre h2"><span>M</span></div>
              <div className="barre h3"><span>M</span></div>
              <div className="barre h4"><span>J</span></div>
              <div className="barre h5"><span>V</span></div>
              <div className="barre h6"><span>S</span></div>
              <div className="barre h7"><span>D</span></div>
            </div>
          </div>
          <div className="case jaune">
            <h3>Virements simples</h3>
            <p>Choisissez un proche, un montant, et c'est envoyé.</p>
          </div>
          <div className="case sombre">
            <h3>Coffre-fort</h3>
            <p>Une salle fermée à double tour, réservée à la direction.</p>
          </div>
        </div>
      </section>

      {/* 4. Nos offres (les pubs) */}
      <section className="offres">
        <h2 className="titre">Nos offres du moment</h2>
        <div className="pubs">
          <div className="pub">
            <div className="pub-haut pub-bleu">
              <small>Crédit immobilier</small>
              <h3>Devenez propriétaire</h3>
            </div>
            <div className="pub-corps">
              <p>Financez votre logement avec un taux fixe et des mensualités claires.</p>
              <p className="pub-prix">À partir de <b>2,9 %</b></p>
              <Link to="/inscription" className="bouton">En profiter</Link>
            </div>
          </div>

          <div className="pub">
            <div className="pub-haut pub-or">
              <small>Carte Gold</small>
              <h3>La carte qui en jette</h3>
            </div>
            <div className="pub-corps">
              <p>Paiements partout, assurances voyage incluses et plafonds élevés.</p>
              <p className="pub-prix">Seulement <b>5 €/mois</b></p>
              <Link to="/inscription" className="bouton">En profiter</Link>
            </div>
          </div>

          <div className="pub">
            <div className="pub-haut pub-nuit">
              <small>Épargne +</small>
              <h3>Faites fructifier</h3>
            </div>
            <div className="pub-corps">
              <p>Mettez de côté à votre rythme et gagnez des intérêts chaque mois.</p>
              <p className="pub-prix">Jusqu'à <b>4 %</b> par an</p>
              <Link to="/inscription" className="bouton">En profiter</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Les étapes pour ouvrir un compte */}
      <section className="etapes">
        <h2 className="titre">Ouvrir un compte en 3 étapes</h2>
        <div className="liste-etapes">
          <div><b className="chiffre">1</b><h3>Inscrivez-vous</h3><p>Un nom d'utilisateur et un mot de passe suffisent.</p></div>
          <div><b className="chiffre">2</b><h3>Connectez-vous</h3><p>Entrez dans votre espace personnel.</p></div>
          <div><b className="chiffre">3</b><h3>Suivez votre solde</h3><p>Retrouvez vos opérations à tout moment.</p></div>
        </div>
      </section>

      {/* 6. Dernier appel avant le bas de page */}
      <section className="appel">
        <h2>Prêt à commencer ?</h2>
        <Link to="/inscription" className="bouton">Ouvrir un compte</Link>
      </section>
    </div>
  );
}

export default Accueil