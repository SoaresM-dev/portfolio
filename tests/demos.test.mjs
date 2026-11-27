import test from 'node:test';
import assert from 'node:assert/strict';
import { carregarConteudo, carregarDemos, ler } from './carregar.mjs';

test('cada projeto com demo em modal tem a demo registrada, e só ele', () => {
  const { PROJECTS } = carregarConteudo();
  const esperado = PROJECTS.filter((p) => p.demo && !p.demoAncora).map((p) => p.id).sort();
  assert.deepEqual(Object.keys(carregarDemos()).sort(), esperado);
});
