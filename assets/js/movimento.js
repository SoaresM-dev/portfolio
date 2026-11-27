/* ============================================================
   movimento.js — rolagem suave (Lenis) e animação de rolagem
   (GSAP + ScrollTrigger). Expõe window.Movimento para o main.js e
   para o destaque do PDV.

   Com movimento reduzido, ou se as bibliotecas não carregarem, nada
   aqui anima: a rolagem fica nativa e todo o conteúdo fica visível.
   ============================================================ */
(function () {
  'use strict';

  const OFFSET = -96; // a altura da nav fixa, a mesma do scroll-padding-top do CSS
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
    // anchors: os links "#secao" da página passam pelo Lenis, já com o desconto da nav
    lenis = new Lenis({ anchors: { offset: OFFSET } });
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
      const offset = centro ? -(window.innerHeight / 2 - el.getBoundingClientRect().height / 2) : OFFSET;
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
  window.addEventListener('load', () => {
    const pronto = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    pronto.then(() => {
      agendarRefresh();
      if (location.hash.length > 1) irPara(location.hash, { imediato: true });
    });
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
