import { test } from "node:test";
import assert from "node:assert/strict";

import {
  ajouterNote,
  basculerFavori,
  creerNote,
  deserialiser,
  modifierNote,
  serialiser,
  supprimerNote,
  trierNotes,
} from "../js/storage.js";

function noteDeTest(surcharges = {}) {
  return {
    id: "note-1",
    titre: "Titre",
    contenu: "Contenu",
    favori: false,
    creeLe: 1000,
    ...surcharges,
  };
}

test("creerNote nettoie le titre et le contenu", () => {
  const note = creerNote("  Épicerie  ", "  lait, pain  ", 1234);
  assert.equal(note.titre, "Épicerie");
  assert.equal(note.contenu, "lait, pain");
  assert.equal(note.favori, false);
  assert.equal(note.creeLe, 1234);
});

test("ajouterNote place la nouvelle note en tête sans muter la liste", () => {
  const initiales = [noteDeTest({ id: "a" })];
  const nouvelle = noteDeTest({ id: "b" });
  const resultat = ajouterNote(initiales, nouvelle);

  assert.equal(resultat.length, 2);
  assert.equal(resultat[0].id, "b");
  assert.equal(initiales.length, 1, "la liste d'origine ne doit pas changer");
});

test("supprimerNote retire uniquement la note visée", () => {
  const notes = [noteDeTest({ id: "a" }), noteDeTest({ id: "b" })];
  const resultat = supprimerNote(notes, "a");

  assert.equal(resultat.length, 1);
  assert.equal(resultat[0].id, "b");
});

test("modifierNote remplace les champs demandés", () => {
  const notes = [noteDeTest({ id: "a", titre: "Avant" })];
  const resultat = modifierNote(notes, "a", { titre: "Après" });

  assert.equal(resultat[0].titre, "Après");
  assert.equal(resultat[0].contenu, "Contenu", "les autres champs restent intacts");
});

test("basculerFavori inverse l'état sans muter la note d'origine", () => {
  const notes = [noteDeTest({ id: "a", favori: false })];
  const resultat = basculerFavori(notes, "a");

  assert.equal(resultat[0].favori, true);
  assert.equal(notes[0].favori, false);
});

test("trierNotes place les favoris avant les autres", () => {
  const notes = [
    noteDeTest({ id: "a", favori: false, creeLe: 3000 }),
    noteDeTest({ id: "b", favori: true, creeLe: 1000 }),
  ];
  const resultat = trierNotes(notes);

  assert.equal(resultat[0].id, "b");
});

test("serialiser puis deserialiser redonne les mêmes notes", () => {
  const notes = [noteDeTest()];
  assert.deepEqual(deserialiser(serialiser(notes)), notes);
});

test("deserialiser retourne une liste vide pour des données invalides", () => {
  assert.deepEqual(deserialiser(null), []);
  assert.deepEqual(deserialiser("pas du JSON"), []);
  assert.deepEqual(deserialiser('{"pas":"une liste"}'), []);
});
