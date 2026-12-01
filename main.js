

console.log("===== Garage de Lyon et du Rhône =====");

// Lancer ce fichier dans le terminal : node main.js

import { vehicules } from "./vehicules.js";

console.log(vehicules);

// ===== Partie 1 · Afficher un véhicule =====

const premier = vehicules[0];
const resultat = `${premier.marque} ${premier.modele} (${premier.annee}) . ${premier.prix} € `;
console.log("1.1", resultat);

const etat = premier.disponible ? "Disponible" : "Vendu";
console.log("1.2", etat);

const recent = premier.annee >= 2020 ?? "Récent";
console.log("1.3", recent);

const dernierEntretien = premier.entretien?.garage ?? "Aucun entretien";
console.log("1.4", dernierEntretien);

const kmBateau = vehicules[5].km ?? "Non concerné";
const KmMoto = vehicules[5].km || "Non concerné";
console.log(`1.5 ${kmBateau} ${KmMoto}`);
/*parce qu"on fait une équivalence sur une chaine de caractère , le || interprete donc 0 comme un vide */

// ===== Partie 2 · Fonctions =====

const decrire = (vehicule) =>
  `${vehicule.marque} ${vehicule.modele} (${vehicule.annee})`;
console.log("2.1", decrire(premier));

const estAbordable = (vehicule) => vehicule.prix < 15000;
console.log("2.2", estAbordable(premier));

function appliquerRemise(prix, remise = 10) {
  const nouveauPrix = prix - (1 * remise) / 100;

  return nouveauPrix;
}
console.log("2.3", appliquerRemise(6900), appliquerRemise(6900, 20));

const creerVehicule = (type, marque, modele) => ({
  type,
  marque,
  modele,
  disponible: true,
});
console.log("2.4", creerVehicule("moto", "Kawasaki", "Z650"));

function pourChaque(liste, action) {
  for (const vehicule of liste) {
    action(vehicule);
  }
}
console.log("2.5");
pourChaque(vehicules, (f) => console.log(decrire(f)));
/* la méthode foreach fait exactement la meme chose que pourChaque*/

function appliquerSi(liste, test, action) {
  for (const vehicule of liste) {
    if (test(vehicule)) {
      action(vehicule);
    }
  }
}
console.log("2.6");
appliquerSi(vehicules, estAbordable, (f) => console.log(decrire(f)));

// ===== Partie 3 · Destructuring, spread et immutabilité =====
const { marque, modele, prix } = vehicules[2];
console.log("3.1", marque, modele, prix);

const etiquette = ({ type, marque, modele }) => `[${type}] ${marque} ${modele}`;
console.log("3.2", etiquette(vehicules[2]));

const [v1, v2, ...autres] = vehicules;
console.log("3.3", v1.modele, v2.modele, autres.length);

const vendu = { ...vehicules[0], disponible: false };
console.log("3.4", vendu.disponible, vehicules[0].disponible);

const teslaRemise = { ...vehicules[2], prix: vehicules[2].prix - 2000 };
console.log("3.5", teslaRemise.prix, vehicules[2].prix);

const avecNouveau = [...vehicules, creerVehicule("moto", "Kawasaki", "Z650")];
console.log("3.6", avecNouveau.length, vehicules.length);
/* Si react recoit le meme objet il ne fait pas de modification */

// ===== Partie 4 · Interroger la collection =====
const descriptions = vehicules.map((f) => decrire(f));
console.log("4.1", descriptions);

const disponibles = vehicules.filter((f) => f.disponible);
console.log("4.2", disponibles.length);

const motos = vehicules.filter((f) => f.type === "moto").map((f) => f.modele);
console.log("4.3", motos);

const findVehicule = (id) => {
  const vehicule = vehicules.find((f) => f.id === id);
  return vehicule?.modele ?? "Introuvable";
};
console.log("4.4", findVehicule(8), findVehicule(42));

const some = vehicules.some((f) => f.type === "bateau");
const every = vehicules.every((f) => f.annee > 2015);

console.log("4.5", some, every);

const valeurStock = disponibles.reduce((somme, f) => somme + f.prix, 0);
console.log(valeurStock);

// ===== Partie 5 · Modules =====
// (créez utils.js, puis importez ici)

// ===== Bonus =====
