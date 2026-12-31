import express from "express"
import jwt from "jsonwebtoken"
import crypto from "crypto"
import pg from "pg"
import bcrypt from "bcryptjs"

const app = express()
const SECRET = crypto.randomBytes(32).toString("hex")

// AJOUT : permet de lire le JSON envoyé par le visiteur
app.use(express.json());

// AJOUT : liste des comptes (en mémoire pour l'instant)
const users = []

// Compte admin
users.push({
  username: "directeur",
  password: bcrypt.hashSync(crypto.randomBytes(16).toString("hex"), 10),
  role: "admin"
})

// connexion a la base PostgreSQL
const { Pool } = pg
const pool = new Pool({
  host: "db", // nom du service db dans le fichier .yaml
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: "banque"
})

// Page d'accueil
app.get("/", (req, res) => {
  res.send("API de la Banque 213");
});

// AJOUT : créer un compte
app.post("/api/register", async (req, res) => {
  // On récupère ce que le visiteur a envoyé
  const { username, password } = req.body;

  // S'il manque quelque chose, on refuse
  if (!username || !password) {
    return res.status(400).json({ message: "Nom et mot de passe obligatoires" });
  }

  // Si le nom est déjà pris, on refuse
  const existe = users.find((user) => user.username === username);
  if (existe) {
    return res.status(409).json({ message: "Ce nom est déjà pris" });
  }

  // On ajoute le compte : le serveur choisit toujours le rôle "user"
  const hash = await bcrypt.hash(password, 10)
  users.push({ username: username, password: hash, role: "user" });
  res.status(201).json({ message: "Compte créé" });
})

// AJOUT : se connecter
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;

  // on cherche le compte par son nom
  const user = users.find((user) => user.username === username)
  // AJOUT : on compare le mot de passe tapé avec le hash stocké
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Nom ou mot de passe incorrect" });
  }

  const token = jwt.sign(
    { username: user.username, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );
  // LA FAILLE : on écrit le token dans les logs à chaque connexion
  logs.push("DEBUG " + user.username + " connecté, token=" + token)
  res.json({ message: "Connecté", token: token })
})


// AJOUT : vérifie le badge avant de laisser passer
function verifierToken(req, res, next) {
  // Le badge arrive sous la forme "Bearer eyJ..." : on garde la 2e partie
  const header = req.headers.authorization || "";
  const token = header.split(" ")[1];

  try {
    req.user = jwt.verify(token, SECRET); // badge valide : on lit son contenu
    next(); // on passe à la suite
  } catch {
    res.status(401).json({ message: "Connectez-vous d'abord" });
  }
}

// AJOUT : infos du compte, seulement avec un badge valide
app.get("/api/compte", verifierToken, (req, res) => {
  res.json({ username: req.user.username, role: req.user.role, solde: 500 });
})

// La liste de tous les comptes - reserver admin
app.get("/api/admin/users", verifierToken, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Réservé a la direction" })
  }
  res.json(users) // renvoie tous les utitlisateurs
})

// AJOUT : le journal de l'application
const logs = [];
logs.push("Serveur démarré");

// AJOUT : le badge du directeur est écrit dans le journal
// (un développeur l'a mis pour tester et a oublié de l'enlever)
const tokenAdmin = jwt.sign(
  { username: "directeur", role: "admin" },
  SECRET,
  { expiresIn: "30d" }
);
logs.push("DEBUG directeur connecte, token=" + tokenAdmin);

// AJOUT : tous les clients connectés peuvent lire le journal
// (on vérifie le badge, mais on oublie de vérifier le rôle)
app.get("/api/debug/logs", verifierToken, (req, res) => {
  res.type("text/plain").send(logs.join("\n"));
});

// AJOUT : le coffre-fort, reserve a l'admin
app.get("/api/coffre", verifierToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Reserve a la direction" });
  }
  // AJOUT : on lit le flag depuis la base PostgreSQL
  const resultat = await pool.query("SELECT flag FROM coffre")
  res.json({ flag: resultat.rows[0].flag })
})

app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
})
