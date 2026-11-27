import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { carregarConteudo, ler, textos, termosLocais, PASTA } from './carregar.mjs';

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

// ---------- Tarefa 2: números, frase e conteúdo novo ----------
const C = carregarConteudo();
const PROIBIDOS = /\bOrix\b|Brasa|painel-convertta|Painel Convertta|Convertta Panel|estruturas-c|\b531\b|yla\.solutions|ylapdv\.tech|ig\.me/i;
const primeiro = (texto, re) => (texto.match(re) || [null])[0];

test('a frase nova, nos dois idiomas', () => {
  assert.equal(C.I18N.pt['hero.h1a'], 'Construo sistemas');
  assert.equal(C.I18N.pt['hero.h1b'], 'sob medida para demandas reais.');
  assert.equal(C.I18N.en['hero.h1a'], 'I build custom software');
  assert.equal(C.I18N.en['hero.h1b'], 'for real-world needs.');
});

test('ordem dos projetos', () => {
  assert.deepEqual(C.PROJECTS.map((p) => p.id), ['yla-pdv', 'aiden', 'painel-unico', 'restaurante', 'consulta-cnpj', 'sql-trafego']);
});

test('todo {pt, en} tem os dois lados, e o I18N tem as mesmas chaves', () => {
  assert.deepEqual(Object.keys(C.I18N.pt).sort(), Object.keys(C.I18N.en).sort());
  const pares = [];
  (function andar(x) {
    if (!x || typeof x !== 'object' || x === C.I18N) return;
    if ('pt' in x || 'en' in x) pares.push(x);
    Object.values(x).forEach(andar);
  })(C);
  for (const o of pares) {
    const rotulo = JSON.stringify(o).slice(0, 80);
    assert.ok('pt' in o && 'en' in o, rotulo);
    if (typeof o.pt === 'string') assert.ok(o.pt.trim() && typeof o.en === 'string' && o.en.trim(), rotulo);
    if (Array.isArray(o.pt)) assert.equal(o.pt.length, o.en.length, rotulo);
  }
});

test('nenhum termo proibido no conteúdo, no HTML ou nas demos', () => {
  const tudo = textos(C).join('\n') + ler('index.html') + ler('assets/js/demos.js') + ler('assets/js/destaque-pdv.js') + ler('assets/js/demos-animadas.js');
  assert.equal(primeiro(tudo, PROIBIDOS), null);
});

test('o PDV sempre com lojas no plural', () => {
  const pick = (o, re) => Object.entries(o).filter(([k]) => re.test(k)).map(([, v]) => v);
  const pdv = textos([C.PROJECTS.find((p) => p.id === 'yla-pdv'), C.TERM, C.TIMELINE,
    pick(C.I18N.pt, /^(hero|about|pdv)\./), pick(C.I18N.en, /^(hero|about|pdv)\./)]).join(' ');
  assert.match(pdv, /em uso em lojas/);
  assert.match(pdv, /in use in stores/);
  assert.equal(primeiro(pdv, /\b(numa|em uma|uma) loja\b|\b(a|one) (phone )?store\b/i), null);
});

test('Painel Único e restaurante sem Yla e sem PDV; o PDV sem o Painel', () => {
  for (const id of ['painel-unico', 'restaurante'])
    assert.equal(primeiro(JSON.stringify(C.PROJECTS.find((p) => p.id === id)), /Yla|PDV/), null, id);
  assert.equal(primeiro(JSON.stringify(C.PROJECTS.find((p) => p.id === 'yla-pdv')), /Painel [ÚU]nico/), null);
});

test('os números saem só do NUMEROS', () => {
  assert.equal(C.fmtN(1764, 'pt'), '1.764');
  assert.equal(C.fmtN(91.49, 'pt', 2), '91,49');
  assert.equal(C.fmtN(91.49, 'en', 2), '91.49');
  const stats = textos(C.PROJECTS.find((p) => p.id === 'yla-pdv').stats);
  assert.ok(stats.includes('1.764') && stats.includes('1,764'), stats.join(' | '));
  assert.equal(C.METRICAS[0].n, C.NUMEROS.pdv.testes);
  assert.ok(textos(C.TERM.pt).some((l) => l.includes('1.764')));
  assert.ok(textos(C.PROJECTS.find((p) => p.id === 'aiden').stats).includes('525'));
  assert.equal(primeiro(ler('index.html'), /data-count=/), null);
});

test('toda tecnologia da stack aparece em algum projeto, menos as desta página', () => {
  const tags = new Set(C.PROJECTS.flatMap((p) => p.tags));
  for (const g of C.STACK) for (const i of g.items) if (!i.pagina) assert.ok(tags.has(i.n), i.n);
});

test('toda chave data-i18n do HTML existe nos dois idiomas', () => {
  for (const [, k] of ler('index.html').matchAll(/data-i18n="([^"]+)"/g)) {
    assert.ok(k in C.I18N.pt, k);
    assert.ok(k in C.I18N.en, k);
  }
});

// ---------- Tarefa 4: destaque do Yla PDV ----------
test('destaque do PDV: cinco capítulos na ordem do desenho', () => {
  assert.deepEqual(C.PDV_DESTAQUE.map((c) => c.id), ['cadastro', 'venda', 'troco', 'financeiro', 'offline']);
  assert.deepEqual(C.PDV_DESTAQUE.map((c) => c.tela), ['cadastro', 'venda', 'pagamento', 'periodo', 'rede']);
});

test('as contas das telas fecham', () => {
  const T = C.PDV_TELAS;
  const total = T.venda.reduce((s, i) => s + i.qtd * i.preco, 0);
  assert.equal(total, 12840);
  assert.equal(T.pagamento.recebido - total, T.pagamento.troco);
  assert.equal(T.periodo.dias.reduce((s, d) => s + d.valor, 0), T.periodo.total);
  assert.equal(T.rede.length, 4);
});

test('a etiqueta de tela recriada', () => {
  assert.equal(C.I18N.pt['pdv.etiqueta'], 'telas recriadas a partir do sistema · dados fictícios');
  assert.equal(C.I18N.en['pdv.etiqueta'], 'screens recreated from the system · fictional data');
});

test('o destaque do PDV não cita o Painel Único', () => {
  assert.equal(primeiro(JSON.stringify(C.PDV_DESTAQUE) + ler('assets/js/destaque-pdv.js'), /Painel [ÚU]nico/), null);
});

// ---------- Tarefa 7: metatags e README ----------
test('a frase antiga sumiu e a nova está nas metatags; o README fala das bibliotecas', () => {
  const html = ler('index.html');
  assert.equal(primeiro(html + textos(C).join(' '), /restrição real|real constraints/i), null);
  assert.match(html, /<meta property="og:description" content="[^"]*sob medida para demandas reais/);
  const readme = ler('README.md');
  assert.equal(primeiro(readme, /Zero dependências/), null);
  assert.match(readme, /GSAP/);
  assert.match(readme, /Lenis/);
});

// ---------- guarda: dado de cliente nunca vai para o repositório ----------
test('nenhum arquivo versionado contém um termo de tests/termos-locais.txt', () => {
  const termos = termosLocais().map((t) => t.toLowerCase());
  if (!termos.length) return; // sem o arquivo local, não há o que conferir
  const versionados = execSync('git ls-files', { cwd: PASTA }).toString().split(/\r?\n/)
    .filter((f) => f && !f.startsWith('assets/vendor/') && !/\.(png|jpe?g|gif|woff2|pdf)$/i.test(f));
  for (const arq of versionados) {
    // sem as barras: um valor escrito como regex (9\.999,99) também conta
    const texto = ler(arq).toLowerCase().replaceAll('\\', '');
    const achados = termos.filter((t) => texto.includes(t)).length;
    // a mensagem não repete o termo: a saída do teste também pode acabar em público
    assert.equal(achados, 0, `${arq} contém ${achados} termo(s) da lista local`);
  }
});

test('a página e as demos não contêm nenhum termo da lista local', () => {
  const tudo = (textos(C).join('\n') + ler('index.html') + ler('assets/js/demos.js') + ler('assets/js/destaque-pdv.js') + ler('assets/js/demos-animadas.js')).toLowerCase();
  const achados = termosLocais().filter((t) => tudo.includes(t.toLowerCase())).length;
  assert.equal(achados, 0, `${achados} termo(s) da lista local na página`);
});
