import test from 'node:test';
import assert from 'node:assert/strict';
import { carregarConteudo, carregarDemos, ler } from './carregar.mjs';

test('cada projeto com demo em modal tem a demo registrada, e só ele', () => {
  const { PROJECTS } = carregarConteudo();
  const esperado = PROJECTS.filter((p) => p.demo && !p.demoAncora).map((p) => p.id).sort();
  assert.deepEqual(Object.keys(carregarDemos()).sort(), esperado);
});

// ---------- Tarefa 5: demo do Painel Único ----------
const ETIQUETA = { pt: 'telas recriadas a partir do sistema · dados fictícios', en: 'screens recreated from the system · fictional data' };

test('painel-unico: etiqueta, quatro fontes e nada de Yla ou PDV', () => {
  const d = carregarDemos()['painel-unico'];
  assert.ok(d, 'demo painel-unico registrada');
  assert.deepEqual({ pt: d.selo.pt, en: d.selo.en }, ETIQUETA);
  assert.equal(typeof d.montar, 'function');
  assert.equal(d.dados.fontes.length, 4);
});

test('as horas do painel somam as vendas do dia', () => {
  const { dados } = carregarDemos()['painel-unico'];
  assert.equal(dados.horas.reduce((s, h) => s + h.valor, 0), dados.kpis[0].valor);
});

test('demos-animadas.js não cita Yla nem PDV', () => {
  const achado = (ler('assets/js/demos-animadas.js').match(/Yla|PDV/) || [null])[0];
  assert.equal(achado, null);
});
