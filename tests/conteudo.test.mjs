import test from 'node:test';
import assert from 'node:assert/strict';
import { carregarConteudo, ler, textos } from './carregar.mjs';

test('os três cards saíram da página', () => {
  const ids = carregarConteudo().PROJECTS.map((p) => p.id);
  for (const id of ['convertta-sites', 'painel-convertta', 'estruturas-c']) assert.ok(!ids.includes(id), id);
});

test('nenhum link para os repositórios que ficaram privados', () => {
  for (const arq of ['index.html', 'assets/js/content.js', 'assets/js/demos.js']) {
    const achado = (ler(arq).match(/painel-convertta|estruturas-c/i) || [null])[0];
    assert.equal(achado, null, `${arq}: ${achado}`);
  }
});
