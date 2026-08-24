// ============================================================
// storage.js — logique des notes (fonctions pures)
// Aucun accès au DOM ici. Les fonctions reçoivent la liste de
// notes et retournent une NOUVELLE liste (pas de mutation).
// ============================================================

export const CLE_STOCKAGE = "bloc-notes.notes";

/** Crée une note. `maintenant` est injectable pour les tests. */
export function creerNote(titre, contenu, maintenant = Date.now()) {
  return {
    id: "note-" + maintenant + "-" + Math.floor(Math.random() * 100000),
    titre: titre.trim(),
    contenu: contenu.trim(),
    favori: false,
    creeLe: maintenant,
  };
}

/** Ajoute une note au début de la liste. */
export function ajouterNote(notes, note) {
  return [note, ...notes];
}

/** Supprime la note portant cet id. */
export function supprimerNote(notes, id) {
  return notes.filter((note) => note.id !== id);
}

/** Remplace certains champs d'une note (titre, contenu). */
export function modifierNote(notes, id, champs) {
  return notes.map((note) =>
    note.id === id ? { ...note, ...champs } : note
  );
}

/** Inverse l'état favori d'une note. */
export function basculerFavori(notes, id) {
  return notes.map((note) =>
    note.id === id ? { ...note, favori: !note.favori } : note
  );
}

/**
 * Trie les notes : favoris d'abord, puis de la plus récente à la
 * plus ancienne.
 */
export function trierNotes(notes) {
  return [...notes].sort((a, b) => {
    if (a.favori !== b.favori) {
      return a.favori ? -1 : 1;
    }
    // BOGUE CONNU : les dates sont comparées comme des chaînes,
    // ce qui donne un ordre incorrect dans certains cas.
    return String(b.creeLe).localeCompare(String(a.creeLe));
  });
}

/** Sérialise la liste de notes pour le stockage. */
export function serialiser(notes) {
  return JSON.stringify(notes);
}

/** Désérialise la liste de notes. Retourne [] si les données sont invalides. */
export function deserialiser(texte) {
  if (!texte) {
    return [];
  }
  try {
    const donnees = JSON.parse(texte);
    return Array.isArray(donnees) ? donnees : [];
  } catch {
    return [];
  }
}

/** Charge les notes depuis un stockage compatible localStorage. */
export function chargerNotes(stockage) {
  return deserialiser(stockage.getItem(CLE_STOCKAGE));
}

/** Sauvegarde les notes dans un stockage compatible localStorage. */
export function sauvegarderNotes(stockage, notes) {
  stockage.setItem(CLE_STOCKAGE, serialiser(notes));
}
