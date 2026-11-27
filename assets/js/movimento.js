/* ============================================================
   movimento.js — rolagem suave (Lenis) e animação de rolagem
   (GSAP + ScrollTrigger). Expõe window.Movimento para o main.js e
   para o destaque do PDV.

   Com movimento reduzido, ou se as bibliotecas não carregarem, nada
   aqui anima: a rolagem fica nativa e todo o conteúdo fica visível.
   ============================================================ */
(function () {
  'use strict';

  // A nav fixa tem 96 px. O Lenis já desconta o scroll-padding-top do CSS (96px) sozinho,
  // então o offset dele fica em zero: descontar de novo parava a seção 192 px abaixo do topo.
  const NAV = 96;
  const prefereReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const temBibliotecas = !!(window.gsap && window.ScrollTrigger && window.Lenis);
  const ligado = temBibliotecas && !prefereReduzido;

  let lenis = null;
  let pausas = 0;
  let refreshAgendado = false;
  let gatilhosRevelar = [];

  if (temBibliotecas) gsap.registerPlugin(ScrollTrigger);

  if (ligado) {
    document.documentElement.classList.add('com-movimento');
    // anchors: os links "#secao" da página passam pelo Lenis, que desconta a nav pelo scroll-padding-top
    lenis = new Lenis({ anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((tempo) => lenis.raf(tempo * 1000));
    gsap.ticker.lagSmoothing(0);
    // No celular a barra de endereço some e volta ao rolar; recalcular tudo nessa hora dá solavanco.
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  function elemento(alvo) {
    if (typeof alvo !== 'string') return alvo;
    try { return document.querySelector(alvo); } catch (e) { return null; }
  }

  /** Rola até a seção ou o elemento, descontando a nav fixa. */
  function irPara(alvo, opcoes = {}) {
    const el = elemento(alvo);
    if (!el) return;
    const centro = opcoes.bloco === 'center';
    if (lenis) {
      // O Lenis mede a altura da página com atraso (ResizeObserver). Logo depois de o
      // main.js desenhar as seções, a medida ainda é a da página vazia, e o destino
      // ficaria preso nela: é o que acontecia ao abrir a página em "#contato".
      lenis.resize();
      // sem offset, o elemento para a NAV px do topo; no centro, desloca a diferença
      const offset = centro ? NAV - (window.innerHeight / 2 - el.getBoundingClientRect().height / 2) : 0;
      lenis.scrollTo(el, { offset, immediate: !!opcoes.imediato, force: true });
    } else {
      el.scrollIntoView({ behavior: prefereReduzido || opcoes.imediato ? 'auto' : 'smooth', block: centro ? 'center' : 'start' });
    }
  }

  /* Modal e paleta seguram a página. As pausas contam: fechar a paleta
     por cima de uma demo aberta não pode soltar a rolagem de trás. */
  function pausar() {
    pausas++;
    if (lenis) lenis.stop();
  }
  function retomar() {
    pausas = Math.max(0, pausas - 1);
    if (lenis && pausas === 0) lenis.start();
  }

  function agendarRefresh() {
    if (!temBibliotecas || refreshAgendado) return;
    refreshAgendado = true;
    requestAnimationFrame(() => { refreshAgendado = false; ScrollTrigger.refresh(); });
  }

  /** Revela, em lotes, os `.reveal` que ainda não apareceram. */
  function revelar() {
    const novos = Array.from(document.querySelectorAll('.reveal:not(.is-in):not([data-revelando])'));
    if (!ligado) {
      novos.forEach((el) => el.classList.add('is-in'));
      return;
    }
    // Re-render (filtro, troca de idioma) tira nós da página; os gatilhos deles morrem junto.
    gatilhosRevelar = gatilhosRevelar.filter((gatilho) => {
      const vivo = gatilho.trigger && gatilho.trigger.isConnected;
      if (!vivo) gatilho.kill();
      return vivo;
    });
    if (novos.length) {
      novos.forEach((el) => el.setAttribute('data-revelando', ''));
      const criados = ScrollTrigger.batch(novos, {
        start: 'top 92%',
        once: true,
        onEnter: (lote) => gsap.to(lote, {
          autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, overwrite: true,
          onComplete() {
            lote.forEach((el) => {
              el.classList.add('is-in');
              el.removeAttribute('data-revelando');
              gsap.set(el, { clearProps: 'opacity,visibility,transform' });
            });
          }
        })
      });
      gatilhosRevelar.push(...criados);
    }
    agendarRefresh();
  }

  /** A entrada do topo, uma vez, quando a página abre. */
  function entradaDoTopo() {
    if (!ligado) return;
    gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7 } })
      .from('.hero .status', { autoAlpha: 0, y: 10 })
      .from('.hero__title .linha > span', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.35')
      .from('.hero__role, .hero__lede', { autoAlpha: 0, y: 12, stagger: 0.08 }, '-=0.5')
      .from('.hero__cta > *', { autoAlpha: 0, y: 10, stagger: 0.05, duration: 0.5 }, '-=0.45')
      .from('.term', { autoAlpha: 0, y: 18, duration: 0.8 }, '-=0.6')
      .from('.metric', { autoAlpha: 0, y: 12, stagger: 0.06, duration: 0.5 }, '-=0.4');
  }

  /* Quando tudo carregou (o main.js já desenhou as seções e as fontes
     chegaram), recalcula as posições e, se a página abriu numa âncora,
     vai até ela de novo: o conteúdo acima dela só existe depois do JS. */
  // As fontes podem terminar de carregar depois do salto e empurrar o conteúdo;
  // enquanto a pessoa não mexer na página, o salto se refaz para continuar certo.
  let pessoaMexeu = false;
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((evento) =>
    window.addEventListener(evento, () => { pessoaMexeu = true; }, { once: true, passive: true }));

  // Ao recarregar ou voltar no histórico, o navegador devolve a pessoa ao ponto em
  // que ela estava. A âncora que ficou no endereço (de um clique na nav, por
  // exemplo) não pode passar por cima disso e jogá-la de volta para a seção.
  const navegacao = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  const voltaAoLugar = navegacao.type === 'reload' || navegacao.type === 'back_forward';

  function irParaAncora() {
    agendarRefresh();
    if (location.hash.length > 1 && !pessoaMexeu && !voltaAoLugar) irPara(location.hash, { imediato: true });
  }

  window.addEventListener('load', () => {
    const pronto = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    pronto.then(irParaAncora);
    if (document.fonts) document.fonts.addEventListener('loadingdone', irParaAncora);
    setTimeout(irParaAncora, 700);
  });

  window.Movimento = {
    // true quando nada anima: preferência do sistema ou bibliotecas ausentes
    reduzido: !ligado,
    lenis,
    irPara,
    pausar,
    retomar,
    revelar,
    entradaDoTopo
  };
})();
