/* ============================================================
   destaque-pdv.js — a seção de destaque do Yla PDV.

   A janela do PDV fica presa na tela enquanto os capítulos rolam ao
   lado (no celular, presa no alto). Cada capítulo troca a tela de
   dentro e toca a animação dela. As telas são recriadas em HTML a
   partir do sistema, com os dados fictícios do PDV_TELAS.

   Com movimento reduzido, cada capítulo ganha a própria janela, parada
   no estado final. A troca de idioma só reescreve os textos: nenhum
   gatilho de rolagem é recriado.
   ============================================================ */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const celular = window.matchMedia('(max-width: 959px)');
  const ORDEM_TELAS = ['cadastro', 'venda', 'pagamento', 'periodo', 'rede'];

  let lang = 'pt';
  let palco = null;
  let janelaViva = null;
  let telaAtual = null;
  let animacao = null;

  const rotulo = (chave) => PDV_TELAS.rotulos[chave][lang];
  const reais = (centavos) => 'R$ ' + fmtN(centavos / 100, lang, 2);
  const subtotais = PDV_TELAS.venda.map((_, i) =>
    PDV_TELAS.venda.slice(0, i + 1).reduce((soma, item) => soma + item.qtd * item.preco, 0));
  const TOTAL = subtotais[subtotais.length - 1];
  const MAIOR_DIA = Math.max(...PDV_TELAS.periodo.dias.map((d) => d.valor));

  /* ---------------- marcação ---------------- */
  // Só estrutura: todo texto entra pelo aplicarTextos, no idioma da vez.

  function telaHTML(id) {
    const P = PDV_TELAS;
    switch (id) {
      case 'cadastro': return `
        <section class="pdv-tela pdv-tela--cadastro" data-tela="cadastro">
          <p class="pdv-aviso"><span data-t="semCadastro"></span><b class="pdv-num">${P.cadastro.codigo}</b></p>
          <div class="pdv-campo"><span data-t="nome"></span><output class="pdv-entrada" data-digita></output></div>
          <div class="pdv-campo pdv-revela" data-passo="preco"><span data-t="preco"></span><output class="pdv-entrada pdv-num" data-reais="${P.cadastro.preco}"></output></div>
          <p class="pdv-botao" data-t="salvarVender"></p>
          <p class="pdv-ok pdv-revela" data-passo="ok" data-t="adicionado"></p>
        </section>`;
      case 'venda': return `
        <section class="pdv-tela pdv-tela--venda" data-tela="venda">
          <div class="pdv-visor"><span data-t="total"></span><output class="pdv-num" data-contador="total"></output></div>
          <p class="pdv-dica" data-t="leia"></p>
          <ul class="pdv-itens">${P.venda.map((item, i) => `
            <li class="pdv-revela" data-passo="item">
              <span class="pdv-itens__nome" data-nome="${i}"></span>
              <span class="pdv-num pdv-itens__qtd">${item.qtd} × <span data-reais="${item.preco}"></span></span>
              <span class="pdv-num" data-reais="${item.qtd * item.preco}"></span>
            </li>`).join('')}
          </ul>
        </section>`;
      case 'pagamento': return `
        <section class="pdv-tela pdv-tela--pagamento" data-tela="pagamento">
          <div class="pdv-linha pdv-revela" data-passo="linha"><span data-t="total"></span><b class="pdv-num" data-reais="${TOTAL}"></b></div>
          <div class="pdv-linha pdv-revela" data-passo="linha"><span data-t="recebido"></span><b class="pdv-num" data-reais="${P.pagamento.recebido}"></b></div>
          <div class="pdv-troco"><span data-t="troco"></span><output class="pdv-num" data-contador="troco"></output></div>
          <p class="pdv-ok pdv-revela" data-passo="ok" data-t="gaveta"></p>
        </section>`;
      case 'periodo': return `
        <section class="pdv-tela pdv-tela--periodo" data-tela="periodo">
          <p class="pdv-titulo-tela" data-t="vendasPeriodo"></p>
          <div class="pdv-barras">${P.periodo.dias.map((d, i) => `
            <div class="pdv-barra"><i data-altura="${Math.round((d.valor / MAIOR_DIA) * 100)}"></i><span data-dia="${i}"></span></div>`).join('')}
          </div>
          <div class="pdv-resumo pdv-revela" data-passo="resumo">
            <div><span data-t="totalSemana"></span><b class="pdv-num" data-reais="${P.periodo.total}"></b></div>
            <div><span data-t="vendas"></span><b class="pdv-num" data-numero="${P.periodo.vendas}"></b></div>
            <div><span data-t="ticket"></span><b class="pdv-num" data-reais="${Math.round(P.periodo.total / P.periodo.vendas)}"></b></div>
          </div>
        </section>`;
      case 'rede': return `
        <section class="pdv-tela pdv-tela--rede" data-tela="rede">
          <div class="pdv-status" data-estado-rede><span class="pdv-status__ponto"></span><span data-texto-rede></span></div>
          <div class="pdv-linha"><span data-t="fila"></span><b class="pdv-num" data-fila>0</b></div>
          <p class="pdv-dica" data-t="vendaSegue"></p>
        </section>`;
      default: return '';
    }
  }

  function janelaHTML(telas, classe) {
    return `
      <div class="pdv-janela ${classe}" aria-hidden="true">
        <div class="pdv-cromo">
          <span class="pdv-bolinhas"><i></i><i></i><i></i></span>
          <span class="pdv-nome">Yla PDV</span>
          <span class="pdv-rede" data-estado-rede><span class="pdv-status__ponto"></span><span data-texto-rede></span></span>
        </div>
        <div class="pdv-telas">${telas.map(telaHTML).join('')}</div>
      </div>`;
  }

  function capituloHTML(cap, i, comJanela) {
    return `
      <article class="pdv-cap" id="pdv-cap-${cap.id}" data-cap="${i}">
        <p class="pdv-cap__num mono">${String(i + 1).padStart(2, '0')}</p>
        <h3 class="pdv-cap__titulo" data-cap-t="titulo"></h3>
        <p class="pdv-cap__funcao" data-cap-t="funcao"></p>
        <p class="pdv-cap__eng"><b data-t="porDentro"></b><span data-cap-t="engenharia"></span></p>
        ${comJanela ? janelaHTML([cap.tela], 'pdv-janela--estatica') : ''}
      </article>`;
  }

  /* ---------------- texto e estado ---------------- */

  function aplicarTextos(raiz) {
    $$('[data-t]', raiz).forEach((el) => { el.textContent = rotulo(el.dataset.t); });
    $$('[data-cap-t]', raiz).forEach((el) => {
      const cap = PDV_DESTAQUE[el.closest('[data-cap]').dataset.cap];
      el.textContent = cap[el.dataset.capT][lang];
    });
    $$('[data-nome]', raiz).forEach((el) => { el.textContent = PDV_TELAS.venda[el.dataset.nome].nome[lang]; });
    $$('[data-reais]', raiz).forEach((el) => { el.textContent = reais(Number(el.dataset.reais)); });
    $$('[data-numero]', raiz).forEach((el) => { el.textContent = fmtN(Number(el.dataset.numero), lang); });
    $$('[data-dia]', raiz).forEach((el) => { el.textContent = PDV_TELAS.periodo.dias[el.dataset.dia].dia[lang]; });
    // o que está no meio de uma animação guarda o valor e só troca o formato
    $$('[data-contador]', raiz).forEach((el) => contador(el, Number(el.dataset.valor || 0)));
    $$('[data-digita]', raiz).forEach((el) => digitar(el, Number(el.dataset.progresso || 0)));
    $$('[data-estado-rede]', raiz).forEach((el) => {
      el.querySelector('[data-texto-rede]').textContent = PDV_TELAS.rede[Number(el.dataset.estado || 0)][lang];
    });
  }

  function contador(el, centavos) {
    el.dataset.valor = centavos;
    el.textContent = reais(centavos);
  }

  function digitar(el, fracao) {
    const nome = PDV_TELAS.cadastro.nome[lang];
    el.dataset.progresso = fracao;
    el.textContent = nome.slice(0, Math.round(fracao * nome.length));
  }

  // 0 sincronizado · 1 sem internet, uma venda guardada · 2 enviando · 3 sincronizado de novo
  function rede(janela, estado) {
    $$('[data-estado-rede]', janela).forEach((el) => {
      el.dataset.estado = estado;
      el.querySelector('[data-texto-rede]').textContent = PDV_TELAS.rede[estado][lang];
    });
    const fila = $('[data-fila]', janela);
    if (fila) fila.textContent = estado === 1 || estado === 2 ? '1' : '0';
  }

  /* Estado de partida (ou de chegada) de uma tela. Só roda com o GSAP
     carregado; o modo parado usa o CSS, em que tudo já nasce visível. */
  function estado(tela, id, final) {
    gsap.set($$('.pdv-revela', tela), { autoAlpha: final ? 1 : 0, x: 0, y: 0 });
    if (id === 'cadastro') digitar($('[data-digita]', tela), final ? 1 : 0);
    if (id === 'venda') contador($('[data-contador="total"]', tela), final ? TOTAL : 0);
    if (id === 'pagamento') contador($('[data-contador="troco"]', tela), final ? PDV_TELAS.pagamento.troco : 0);
    if (id === 'periodo') gsap.set($$('.pdv-barra i', tela), { scaleY: final ? 1 : 0 });
    if (id === 'rede') rede(janelaViva, 0);
  }

  function animar(tela, id) {
    estado(tela, id, false);
    const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.4 } });
    if (id === 'cadastro') {
      const campo = $('[data-digita]', tela);
      const p = { f: 0 };
      tl.to(p, { f: 1, duration: 0.9, ease: 'none', onUpdate: () => digitar(campo, p.f) }, 0.3)
        .to($('[data-passo="preco"]', tela), { autoAlpha: 1 }, '+=0.15')
        .to($('.pdv-botao', tela), { scale: 0.95, duration: 0.12, yoyo: true, repeat: 1 }, '+=0.25')
        .to($('[data-passo="ok"]', tela), { autoAlpha: 1 }, '+=0.05');
    } else if (id === 'venda') {
      const total = $('[data-contador="total"]', tela);
      $$('[data-passo="item"]', tela).forEach((item, i) => {
        const p = { v: i ? subtotais[i - 1] : 0 };
        tl.fromTo(item, { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0 }, 0.25 + i * 0.7)
          .to(p, { v: subtotais[i], duration: 0.45, onUpdate: () => contador(total, Math.round(p.v)) }, '<');
      });
    } else if (id === 'pagamento') {
      const troco = $('[data-contador="troco"]', tela);
      const p = { v: 0 };
      tl.to($$('[data-passo="linha"]', tela), { autoAlpha: 1, stagger: 0.2 }, 0.2)
        .to(p, { v: PDV_TELAS.pagamento.troco, duration: 0.6, onUpdate: () => contador(troco, Math.round(p.v)) })
        .to($('[data-passo="ok"]', tela), { autoAlpha: 1 }, '+=0.1');
    } else if (id === 'periodo') {
      tl.to($$('.pdv-barra i', tela), { scaleY: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out' }, 0.2)
        .to($('[data-passo="resumo"]', tela), { autoAlpha: 1 }, '-=0.2');
    } else if (id === 'rede') {
      tl.call(() => rede(janelaViva, 1), null, 0.6)
        .call(() => rede(janelaViva, 2), null, 2.4)
        .call(() => rede(janelaViva, 3), null, 3.4);
    }
    return tl;
  }

  function mostrarTela(id) {
    if (id === telaAtual) return;
    const telas = $$('.pdv-tela', janelaViva);
    const para = telas.find((t) => t.dataset.tela === id);
    if (animacao) animacao.kill();
    telaAtual = id;
    if (id !== 'rede') rede(janelaViva, 0);
    telas.forEach((t) => { if (t !== para) gsap.to(t, { autoAlpha: 0, duration: 0.25, overwrite: true }); });
    gsap.fromTo(para, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.35, overwrite: true });
    animacao = animar(para, id);
  }

  function ativar(i) {
    $$('.pdv-cap', palco).forEach((el, j) => el.classList.toggle('is-ativo', j === i));
    mostrarTela(PDV_DESTAQUE[i].tela);
  }

  /* ---------------- montagem ---------------- */

  function montarParado() {
    palco.innerHTML = `<div class="pdv-palco pdv-palco--parado">${PDV_DESTAQUE.map((c, i) => capituloHTML(c, i, true)).join('')}</div>`;
    $$('.pdv-barra i', palco).forEach((barra) => { barra.style.height = barra.dataset.altura + '%'; });
    aplicarTextos(palco);
    $$('.pdv-janela', palco).forEach((janela) => {
      $$('[data-digita]', janela).forEach((el) => digitar(el, 1));
      $$('[data-contador="total"]', janela).forEach((el) => contador(el, TOTAL));
      $$('[data-contador="troco"]', janela).forEach((el) => contador(el, PDV_TELAS.pagamento.troco));
      // parada, a tela de rede mostra o momento sem internet, que é o que ela existe para contar
      rede(janela, $('[data-tela="rede"]', janela) ? 1 : 0);
    });
    $$('.pdv-cap', palco).forEach((cap) => cap.classList.add('is-ativo'));
  }

  function montarVivo() {
    palco.innerHTML = `
      <div class="pdv-palco">
        <div class="pdv-capitulos">${PDV_DESTAQUE.map((c, i) => capituloHTML(c, i, false)).join('')}</div>
        <div class="pdv-lado"><div class="pdv-lado__fixo">${janelaHTML(ORDEM_TELAS, 'pdv-janela--viva')}</div></div>
      </div>`;
    janelaViva = $('.pdv-janela--viva', palco);
    // a etiqueta "telas recriadas" acompanha a janela presa
    const etiqueta = $('#yla-pdv .destaque__etiqueta');
    if (etiqueta) $('.pdv-lado__fixo', palco).appendChild(etiqueta);
    $$('.pdv-barra i', palco).forEach((barra) => { barra.style.height = barra.dataset.altura + '%'; });
    aplicarTextos(palco);

    // começa na primeira tela, no estado de partida, sem animar
    $$('.pdv-tela', janelaViva).forEach((t, i) => gsap.set(t, { autoAlpha: i === 0 ? 1 : 0 }));
    estado($('[data-tela="cadastro"]', janelaViva), 'cadastro', false);
    rede(janelaViva, 0);

    // No celular a janela fica presa no alto (top: 64px no CSS) e o texto só aparece
    // abaixo dela: a linha que troca de capítulo é a borda de baixo da janela.
    const linhaCelular = () => Math.round($('.pdv-lado', palco).offsetHeight + 64 + 8);

    PDV_DESTAQUE.forEach((cap, i) => {
      ScrollTrigger.create({
        trigger: `#pdv-cap-${cap.id}`,
        // o primeiro capítulo ativa assim que entra na tela: quem chega pela âncora
        // #yla-pdv já vê a tela do cadastro animando enquanto lê a abertura
        start: () => (i === 0 ? 'top 90%' : celular.matches ? `top ${linhaCelular()}px` : 'top 55%'),
        end: () => (celular.matches ? `bottom ${linhaCelular()}px` : 'bottom 55%'),
        onToggle: (self) => { if (self.isActive) ativar(i); }
      });
    });
    // a seção cresceu: as posições de tudo abaixo dela mudaram
    Movimento.revelar();
  }

  function montar() {
    palco = $('#pdvPalco');
    if (!palco) return;
    if (Movimento.reduzido) montarParado();
    else montarVivo();
  }

  // O main.js avisa o idioma no fim de cada applyLang; o primeiro aviso monta a seção.
  document.addEventListener('portfolio:idioma', (e) => {
    lang = e.detail && e.detail.lang === 'en' ? 'en' : 'pt';
    if (!palco) { montar(); return; }
    aplicarTextos(palco);
  });

  window.DestaquePdv = { telaAtual: () => telaAtual };
})();
