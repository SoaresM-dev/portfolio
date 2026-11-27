/* ============================================================
   demos-animadas.js — as demos de sistemas com código fechado.

   Baixado junto com as outras demos, no primeiro clique em "Demo".
   As telas são recriadas em HTML a partir de cada sistema, com dados
   fictícios, e animadas com GSAP. A demo diz o que é: o selo e a nota
   avisam que é recriação, como manda a regra do demos.js.

   Cada `montar` devolve uma função que desmonta a animação: o main.js
   chama ao fechar o modal, para nenhuma timeline ficar rodando atrás.
   ============================================================ */
(function () {
  'use strict';

  const ETIQUETA = {
    pt: 'telas recriadas a partir do sistema · dados fictícios',
    en: 'screens recreated from the system · fictional data'
  };

  const reais = (centavos, lang) => 'R$ ' + fmtN(centavos / 100, lang, 2);
  const parado = () => !window.gsap || (window.Movimento && Movimento.reduzido);

  /* ============================================================
     Painel Único — o dia de uma loja num painel só
     ============================================================ */

  // As horas somam as vendas do dia; os testes conferem.
  const PAINEL = {
    loja: { pt: 'Loja Modelo', en: 'Sample Store' },
    dia: { pt: 'terça-feira', en: 'Tuesday' },
    kpis: [
      { rotulo: { pt: 'Vendas hoje', en: 'Sales today' }, valor: 348290, tipo: 'reais', nota: { pt: '+12% sobre a terça passada', en: '+12% vs. last Tuesday' } },
      { rotulo: { pt: 'Ticket médio', en: 'Average ticket' }, valor: 6110, tipo: 'reais', nota: { pt: '57 vendas', en: '57 sales' } },
      { rotulo: { pt: 'Margem', en: 'Margin' }, valor: 38, tipo: 'pct', nota: { pt: 'meta de 35%', en: 'target 35%' } },
      { rotulo: { pt: 'A receber no cartão', en: 'Card receivables' }, valor: 914000, tipo: 'reais', nota: { pt: 'próximos 7 dias', en: 'next 7 days' } }
    ],
    horas: [
      { hora: '9h', valor: 21040 }, { hora: '10h', valor: 35460 }, { hora: '11h', valor: 48230 },
      { hora: '12h', valor: 61870 }, { hora: '13h', valor: 29950 }, { hora: '14h', valor: 33720 },
      { hora: '15h', valor: 52150 }, { hora: '16h', valor: 46310 }, { hora: '17h', valor: 19560 }
    ],
    alerta: { pt: 'Estoque baixo: 3 produtos abaixo do mínimo', en: 'Low stock: 3 products below the minimum' },
    fontes: [
      { nome: { pt: 'ERP', en: 'ERP' }, detalhe: { pt: 'vendas e estoque', en: 'sales and stock' }, quando: { pt: 'há 4 min', en: '4 min ago' } },
      { nome: { pt: 'Maquininha', en: 'Card machine' }, detalhe: { pt: 'vendas no cartão e recebíveis', en: 'card sales and receivables' }, quando: { pt: 'há 12 min', en: '12 min ago' } },
      { nome: { pt: 'Banco', en: 'Bank' }, detalhe: { pt: 'extrato da conta', en: 'account statement' }, quando: { pt: 'há 1 h', en: '1 h ago' } },
      { nome: { pt: 'Planilha de metas', en: 'Goals spreadsheet' }, detalhe: { pt: 'metas do mês', en: 'monthly goals' }, quando: { pt: 'há 2 dias', en: '2 days ago' } }
    ],
    rotulos: {
      hoje: { pt: 'Hoje', en: 'Today' },
      fontes: { pt: 'Fontes', en: 'Sources' },
      equipe: { pt: 'Equipe', en: 'Team' },
      porHora: { pt: 'Vendas por hora', en: 'Sales by hour' },
      conectadas: { pt: '4 conectadas', en: '4 connected' }
    }
  };

  function valorKpi(k, v, lang) {
    return k.tipo === 'pct' ? fmtN(v, lang) + '%' : reais(v, lang);
  }

  function demoPainel(corpo, ctx) {
    const L = ctx.lang;
    const e = ctx.esc;
    const P = PAINEL;
    const R = (chave) => e(P.rotulos[chave][L]);
    const maior = Math.max(...P.horas.map((h) => h.valor));
    const quieto = parado();

    corpo.innerHTML = `
      <div class="pu${quieto ? ' pu--parado' : ''}">
        <aside class="pu-lado">
          <p class="pu-marca"><span class="pu-logo" aria-hidden="true"></span>${e(P.loja[L])}</p>
          <nav class="pu-menu" aria-hidden="true">
            <span class="is-on" data-aba="hoje">${R('hoje')}</span>
            <span data-aba="fontes">${R('fontes')}</span>
            <span>${R('equipe')}</span>
          </nav>
        </aside>
        <div class="pu-area">
          <section class="pu-pagina" data-pagina="hoje">
            <header class="pu-topo"><h4>${R('hoje')}</h4><span class="pu-fraco">${e(P.dia[L])}</span></header>
            <div class="pu-kpis">${P.kpis.map((k, i) => `
              <div class="pu-kpi">
                <span>${e(k.rotulo[L])}</span>
                <b data-kpi="${i}">${valorKpi(k, quieto ? k.valor : 0, L)}</b>
                <small>${e(k.nota[L])}</small>
              </div>`).join('')}
            </div>
            <div class="pu-bloco">
              <p class="pu-bloco__titulo">${R('porHora')}</p>
              <div class="pu-horas">${P.horas.map((h) => `
                <div class="pu-hora"><i style="height:${Math.round((h.valor / maior) * 100)}%"></i><span>${h.hora}</span></div>`).join('')}
              </div>
            </div>
            <p class="pu-alerta">${e(P.alerta[L])}</p>
          </section>
          <section class="pu-pagina" data-pagina="fontes">
            <header class="pu-topo"><h4>${R('fontes')}</h4><span class="pu-fraco">${R('conectadas')}</span></header>
            <ul class="pu-fontes">${P.fontes.map((f) => `
              <li><span class="pu-ponto" aria-hidden="true"></span><b>${e(f.nome[L])}</b><span>${e(f.detalhe[L])}</span><small>${e(f.quando[L])}</small></li>`).join('')}
            </ul>
          </section>
        </div>
      </div>`;

    if (quieto) return null;

    const raiz = corpo.querySelector('.pu');
    const hoje = raiz.querySelector('[data-pagina="hoje"]');
    const fontes = raiz.querySelector('[data-pagina="fontes"]');
    const aba = (nome) => raiz.querySelectorAll('[data-aba]').forEach((a) => a.classList.toggle('is-on', a.dataset.aba === nome));

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, defaults: { ease: 'power2.out' } });
    tl.call(() => aba('hoje'), null, 0)
      .set(hoje, { autoAlpha: 1, x: 0 }, 0)
      .set(fontes, { autoAlpha: 0 }, 0);
    P.kpis.forEach((k, i) => {
      const alvo = raiz.querySelector(`[data-kpi="${i}"]`);
      const p = { v: 0 };
      tl.fromTo(p, { v: 0 }, {
        v: k.valor, duration: 1, onUpdate: () => { alvo.textContent = valorKpi(k, Math.round(p.v), L); }
      }, 0.2 + i * 0.12);
    });
    tl.fromTo(raiz.querySelectorAll('.pu-hora i'), { scaleY: 0 }, { scaleY: 1, duration: 0.5, stagger: 0.06 }, 0.8)
      .fromTo(raiz.querySelector('.pu-alerta'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4 }, '+=0.3')
      .to({}, { duration: 1.8 })
      .call(() => aba('fontes'))
      .to(hoje, { autoAlpha: 0, x: -12, duration: 0.3 })
      .fromTo(fontes, { autoAlpha: 0, x: 12 }, { autoAlpha: 1, x: 0, duration: 0.35 }, '<')
      .fromTo(fontes.querySelectorAll('li'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.12 })
      .to({}, { duration: 2.2 })
      .to(fontes, { autoAlpha: 0, duration: 0.3 });

    return () => tl.kill();
  }

  /* ============================================================
     Registro
     ============================================================ */
  Object.assign(window.DEMOS, {
    'painel-unico': {
      titulo: { pt: 'O dia de uma loja num painel só', en: 'A store day in one dashboard' },
      selo: ETIQUETA,
      nota: {
        pt: 'O código é fechado, então estas telas foram recriadas em HTML a partir do sistema, com a fonte e as cores dele. A loja, os números e as fontes conectadas são fictícios.',
        en: 'The code is closed source, so these screens were recreated in HTML from the system, with its font and colors. The store, the numbers and the connected sources are fictional.'
      },
      dados: PAINEL,
      montar: demoPainel
    }
  });
})();
