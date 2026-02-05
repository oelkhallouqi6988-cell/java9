// Exemple de tableau
const fruits = ["pomme", "banane", "cerise"];
console.log("Tableau de fruits :", fruits);

// Accéder à un élément du tableau
console.log("Premier fruit :", fruits[0]);

// Exemple d'objet
const personne = {
  nom: "Alice",
  age: 25,
  ville: "Paris"
};
console.log("Objet personne :", personne);

// Accéder à une propriété de l'objet
console.log("Nom de la personne :", personne.nom);

// Boucle sur un tableau
fruits.forEach((fruit, index) => {
  console.log(`Fruit #${index + 1}: ${fruit}`);
});

// Boucle sur un objet
for (let key in personne) {
  console.log(`${key} : ${personne[key]}`);
}
// ==============================
// Exercice 1.1 — Création et accès
// ==============================
const fruits = ["pomme", "banane", "poire"];
console.log("Premier fruit :", fruits[0]);                 // "pomme"
console.log("Dernier fruit :", fruits[fruits.length - 1]); // "poire"

// Remplacer le 2e élément par "kiwi"
fruits[1] = "kiwi";
console.log("Longueur du tableau :", fruits.length); // 3

// ==============================
// Exercice 1.2 — Ajout, retrait, découpe
// ==============================
fruits.push("mangue");             // ajoute à la fin
const last = fruits.pop();          // retire le dernier
fruits.unshift("fraise");          // ajoute au début
const first = fruits.shift();       // retire le premier

// Slice pour copier les 2 premiers sans modifier fruits
const quelquesFruits = fruits.slice(0, 2);

// Splice pour remplacer le 2e élément par "abricot"
fruits.splice(1, 1, "abricot");

console.log({ last, first, fruits, quelquesFruits });

// ==============================
// Exercice 1.3 — Itérations
// ==============================
console.log("=== for classique ===");
// ==============================
// Exercice 2.1 — Création et accès
// ==============================
const etudiant = {
  prenom: "Lina",
  nom: "Durand",
  age: 21,
  notes: [14, 16, 12],
  moyenne() {
    const s = this.notes.reduce((a, n) => a + n, 0);
    return s / this.notes.length;
  }
};

// Accès aux propriétés
console.log("Prénom :", etudiant.prenom);
console.log("Nom :", etudiant["nom"]);
console.log("Moyenne :", etudiant.moyenne());

// ==============================
// Exercice 2.2 — Mise à jour, ajout, suppression
// ==============================
etudiant.age = 22;                // mise à jour
etudiant.filiere = "Informatique"; // ajout
delete etudiant.filiere;           // suppression

console.log("Clés de l'objet :", Object.keys(etudiant));

// =============
// Données de départ
const livres = [
  { id: 1, titre: "Clean Code", auteur: "Robert C. Martin", annee: 2008, stock: 3, prix: 35.5 },
  { id: 2, titre: "You Don’t Know JS", auteur: "Kyle Simpson", annee: 2015, stock: 0, prix: 28.0 },
  { id: 3, titre: "Eloquent JavaScript", auteur: "Marijn Haverbeke", annee: 2018, stock: 5, prix: 32.9 },
  { id: 4, titre: "JavaScript: The Good Parts", auteur: "Douglas Crockford", annee: 2008, stock: 2, prix: 22.0 },
];

// ==============================
// Exercice 3.1 — Transformations
// ==============================

// Liste des titres
const titres = livres.map(l => l.titre);

// Livres en stock
const enStock = livres.filter(l => l.stock > 0);

// Total de la valeur du stock (prix * stock cumulé)
const valeurStock = livres.reduce((acc, l) => acc + l.prix * l.stock, 0);

// Livre le plus ancien
const plusAncien = livres.reduce((min, l) => (l.annee < min.annee ? l : min));

// Livre le plus récent
const plusRecent = livres.reduce((max, l) => (l.annee > max.annee ? l : max));

console.log("=== Transformations ===");
console.log({ titres, enStock, valeurStock, plusAncien, plusRecent });

// ==============================
// Exercice 3.2 — Recherche et mise à jour immuable
// ==============================

// Trouver le livre avec id == 3
const livre3 = livres.find(l => l.id === 3);

// Augmenter le stock de l'id == 2 sans muter l'array original
const livresMaj = livres.map(l => (l.id === 2 ? { ...l, stock: l.stock + 1 } : l));

console.log("=== Recherche et mise à jour immuable ===");
console.log("Livre id=3 :", livre3);
console.log("Livres après mise à jour stock id=2 :", livresMaj);

// ==============================
// Exercice 3.3 — Regroupement par année (bonus)
// ==============================
const parAnnee = livres.reduce((acc, l) => {
  (acc[l.annee] ||= []).push(l);
  return acc;
}, {});

console.log("=== Regroupement par année ===");
console.log(parAnnee);
// Données de départ
const livres = [
  { id: 1, titre: "Clean Code", auteur: "Robert C. Martin", annee: 2008, stock: 3, prix: 35.5 },
  { id: 2, titre: "You Don’t Know JS", auteur: "Kyle Simpson", annee: 2015, stock: 0, prix: 28.0 },
  { id: 3, titre: "Eloquent JavaScript", auteur: "Marijn Haverbeke", annee: 2018, stock: 5, prix: 32.9 },
  { id: 4, titre: "JavaScript: The Good Parts", auteur: "Douglas Crockford", annee: 2008, stock: 2, prix: 22.0 },
];

// ==============================
// Fonctions du module
// ==============================

// Retourne une copie triée par titre
function lister(livres) {
  return [...livres].sort((a, b) => a.titre.localeCompare(b.titre));
}

// Génère un id unique
function genererId(livres) {
  return livres.length ? Math.max(...livres.map(l => l.id ?? 0)) + 1 : 1;
}

// Ajoute un livre (immutabilité)
function ajouter(livres, livre) {
  const id = livre.id ?? genererId(livres);
  return [...livres, { ...livre, id }];
}

// Met à jour un livre par id (immutabilité)
function maj(livres, id, patch) {
  return livres.map(l => (l.id === id ? { ...l, ...patch } : l));
}

// Supprime un livre par id (immutabilité)
function supprimer(livres, id) {
  return livres.filter(l => l.id !== id);
}

// Recherche livres par titre ou auteur (insensible à la casse)
function rechercher(livres, q) {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return livres.filter(
    l =>
      l.titre.toLowerCase().includes(s) ||
      l.auteur.toLowerCase().includes(s)
  );
}

// ==============================
// Démonstration rapide
// ==============================
let etat = [...livres];

// Ajouter un livre
etat = ajouter(etat, { titre: "Refactoring", auteur: "Martin Fowler", annee: 1999, stock: 4, prix: 40 });

// Mettre à jour le stock du livre id=2
etat = maj(etat, 2, { stock: 3 });

// Supprimer le livre id=4
etat = supprimer(etat, 4);

// Lister les livres triés par titre
console.log("=== Liste triée ===");
console.log(lister(etat));

// Rechercher par "martin"
console.log("=== Recherche 'martin' ===");
console.log(rechercher(etat, "martin"));

// Vérification d'immutabilité
const original = [...livres];
const majTest = maj(original, 1, { stock: 10 });
console.log("Original inchangé ?", original[0].stock === 3); // true
console.log("Nouvel état du livre id=1 :", majTest.find(l => l.id === 1));


const livresTries = [...livres].sort((a, b) => a.titre.localeCompare(b.titre));


C

const notesAsc = [...notes].sort((a, b) => a - b);
const notesDesc = [...notes].sort((a, b) => b - a);



filter() 

const livreId3 = livres.find(livre => livre.id === 3); // un objet
const livresStockPositif = livres.filter(livre => livre.stock > 0); // tableau


function ajouterLivre(livres, nouveauLivre) {
  const id = nouveauLivre.id ?? Math.max(...livres.map(l => l.id)) + 1;
  return [...livres, { ...nouveauLivre, id }];
}


const livresEnStock = livres.filter(({ stock }) => stock > 0);
const titresLivres = livres.map(({ titre }) => titre);

Éviter : l, n, x

Préférer : livre, note, stock, auteur, titre

const valeurTotaleStock = livres.reduce((total, livre) => total + livre.prix * livre.stock, 0);
