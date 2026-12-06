'use strict';

/**
 * Jeu de donnees commun aux trois formats.
 *
 * Les champs sont volontairement identiques a ceux du schema Protobuf :
 * toute divergence fausserait la comparaison des tailles.
 */

const COLLABORATEURS = [
  { id: 21, nom: 'Yasmine', salaire: 14500 },
  { id: 22, nom: 'Idriss', salaire: 13200 },
  { id: 23, nom: 'Nour', salaire: 16800 },
  { id: 24, nom: 'Hicham', salaire: 11900 },
  { id: 25, nom: 'Salma', salaire: 15700 },
];

function buildDataset() {
  return { collaborateur: COLLABORATEURS.map((item) => ({ ...item })) };
}

module.exports = { buildDataset, COLLABORATEURS };