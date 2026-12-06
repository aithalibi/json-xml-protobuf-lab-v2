'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const json = require('../src/formats/json');
const xml = require('../src/formats/xml');
const protobuf = require('../src/formats/protobuf');
const { FORMATS } = require('../src/formats');
const { buildDataset } = require('../src/dataset');

test('JSON : un encodage puis un decodage restituent la structure', () => {
  const dataset = buildDataset();

  const restored = json.decode(json.encode(dataset));

  assert.deepEqual(restored, dataset);
});

test('JSON : sans indentation la charge reste compacte', () => {
  const dataset = buildDataset();

  const compact = json.encode(dataset);
  const indented = json.encode(dataset, { indent: 2 });

  assert.ok(indented.length > compact.length);
  assert.equal(compact.toString('utf8').includes('\n'), false);
});

test('XML : un encodage puis un decodage conservent les valeurs', () => {
  const dataset = buildDataset();

  const restored = xml.decode(xml.encode(dataset));
  const collaborateurs = restored.collaborateurs.collaborateur;

  assert.equal(collaborateurs.length, 5);
  assert.equal(collaborateurs[0].nom._text, 'Yasmine');
  assert.equal(Number(collaborateurs[4].salaire._text), 15700);
});

test('XML : un noeud racine unique est toujours present', () => {
  const payload = xml.encode(buildDataset()).toString('utf8');

  assert.ok(payload.startsWith('<collaborateurs>'));
  assert.ok(payload.trimEnd().endsWith('</collaborateurs>'));
});

test('Protobuf : un encodage puis un decodage restituent les employes', () => {
  const dataset = buildDataset();

  const restored = protobuf.decode(protobuf.encode(dataset));

  assert.equal(restored.collaborateur.length, 5);
  assert.deepEqual(
    restored.collaborateur.map((collaborateur) => collaborateur.nom),
    ['Yasmine', 'Idriss', 'Nour', 'Hicham', 'Salma']
  );
  assert.equal(restored.collaborateur[1].salaire, 13200);
});

test('Protobuf : un schema non respecte est refuse avant encodage', () => {
  assert.throws(
    () => protobuf.encode({ collaborateur: [{ id: 'pas un entier', nom: 'Yasmine', salaire: 1 }] }),
    /schema Protobuf/
  );
});

test('Protobuf est le format le plus compact des trois', () => {
  const dataset = buildDataset();
  const sizes = FORMATS.map((format) => ({
    id: format.id,
    bytes: format.encode(dataset).length,
  }));

  const smallest = sizes.reduce((best, item) => (item.bytes < best.bytes ? item : best), sizes[0]);

  assert.equal(smallest.id, 'protobuf');
  assert.ok(sizes.find((item) => item.id === 'xml').bytes > sizes.find((item) => item.id === 'json').bytes);
});