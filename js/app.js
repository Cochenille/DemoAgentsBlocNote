// ============================================================
// app.js — interaction avec le DOM et localStorage
// Aucune logique métier ici : tout passe par storage.js.
// ============================================================

import {
  ajouterNote,
  basculerFavori,
  chargerNotes,
  creerNote,
  modifierNote,
  sauvegarderNotes,
  supprimerNote,
  trierNotes,
} from "./storage.js";

// ---- État ---------------------------------------------------

let notes = chargerNotes(localStorage);
let idEnEdition = null;

// ---- Éléments du DOM ---------------------------------------

const formulaire = document.querySelector("#formulaire-note");
const champTitre = document.querySelector("#champ-titre");
const champContenu = document.querySelector("#champ-contenu");
const boutonAnnuler = document.querySelector("#bouton-annuler");
const liste = document.querySelector("#liste-notes");
const compteur = document.querySelector("#compteur");
const gabarit = document.querySelector("#gabarit-note");

// ---- Affichage ---------------------------------------------

function majCompteur() {
  const n = notes.length;
  compteur.textContent = n === 1 ? "1 note" : n + " notes";
}

function afficherNotes() {
  liste.replaceChildren();

  for (const note of trierNotes(notes)) {
    const carte = gabarit.content.cloneNode(true);
    const article = carte.querySelector(".note");

    article.dataset.id = note.id;
    if (note.favori) {
      article.classList.add("favori");
    }

    // Toujours textContent : le contenu vient de l'utilisateur.
    carte.querySelector(".note-titre").textContent = note.titre;
    carte.querySelector(".note-contenu").textContent = note.contenu;
    carte.querySelector(".note-date").textContent = formaterDate(note.creeLe);

    liste.appendChild(carte);
  }
}

function formaterDate(horodatage) {
  return new Date(horodatage).toLocaleDateString("fr-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function reinitialiserFormulaire() {
  idEnEdition = null;
  formulaire.reset();
  boutonAnnuler.hidden = true;
  champTitre.focus();
}

// ---- Événements --------------------------------------------

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();

  const titre = champTitre.value.trim();
  const contenu = champContenu.value.trim();
  if (!titre) {
    return;
  }

  if (idEnEdition) {
    notes = modifierNote(notes, idEnEdition, { titre, contenu });
  } else {
    notes = ajouterNote(notes, creerNote(titre, contenu));
  }

  sauvegarderNotes(localStorage, notes);
  afficherNotes();
  majCompteur();
  reinitialiserFormulaire();
});

boutonAnnuler.addEventListener("click", reinitialiserFormulaire);

liste.addEventListener("click", (evenement) => {
  const article = evenement.target.closest(".note");
  if (!article) {
    return;
  }
  const id = article.dataset.id;

  if (evenement.target.matches(".bouton-favori")) {
    notes = basculerFavori(notes, id);
  } else if (evenement.target.matches(".bouton-supprimer")) {
    notes = supprimerNote(notes, id);
    // BOGUE CONNU : le compteur n'est pas rafraîchi ici.
  } else if (evenement.target.matches(".bouton-modifier")) {
    const note = notes.find((n) => n.id === id);
    idEnEdition = id;
    champTitre.value = note.titre;
    champContenu.value = note.contenu;
    boutonAnnuler.hidden = false;
    champTitre.focus();
    return; // rien à sauvegarder tant que le formulaire n'est pas soumis
  } else {
    return;
  }

  sauvegarderNotes(localStorage, notes);
  afficherNotes();
});

// ---- Démarrage ---------------------------------------------

afficherNotes();
majCompteur();
