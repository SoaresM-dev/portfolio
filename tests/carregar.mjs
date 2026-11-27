// Carrega os arquivos da página dentro do Node para os testes conferirem o
// conteúdo sem navegador. Cada arquivo roda embrulhado numa função: assim as
// `const` de topo não vazam para o escopo global entre um teste e outro, e os
// objetos nascem neste mesmo contexto (o assert compara protótipos).
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const RAIZ = new URL('../', import.meta.url);

export const ler = (rel) => readFileSync(new URL(rel, RAIZ), 'utf8');
const existe = (rel) => existsSync(new URL(rel, RAIZ));

/** Roda o content.js e devolve toda `const` e `function` de topo dele. */
export function carregarConteudo() {
  const fonte = ler('assets/js/content.js');
  const nomes = [...fonte.matchAll(/^(?:const|function) (\w+)/gm)].map((m) => m[1]);
  return vm.runInThisContext(`(function () {\n${fonte}\n;return { ${nomes.join(', ')} };\n})()`, {
    filename: 'content.js'
  });
}

/** Roda as demos na ordem em que a página as baixa e devolve o window.DEMOS. */
export function carregarDemos() {
  // O demos.js lê o SQL_DEMO do demos-sql.js pelo nome, então os arquivos
  // rodam juntos, no mesmo escopo, como na página.
  const fonte = ['assets/js/demos-sql.js', 'assets/js/demos.js', 'assets/js/demos-animadas.js']
    .filter(existe)
    .map(ler)
    .join('\n;\n');
  const janela = {};
  vm.runInThisContext(`(function (window, document) {\n${fonte}\n})`, { filename: 'demos' })(janela, {});
  return janela.DEMOS;
}

/** Toda string de `x`, em profundidade. */
export function textos(x) {
  if (typeof x === 'string') return [x];
  if (Array.isArray(x)) return x.flatMap(textos);
  if (x && typeof x === 'object') return Object.values(x).flatMap(textos);
  return [];
}
