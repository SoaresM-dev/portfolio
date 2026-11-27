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
     Sistema para restaurantes — o caminho de um pedido
     ============================================================ */

  // A conta fecha e divide por dois; os testes conferem.
  const RESTAURANTE = {
    mesa: 4,
    itens: [
      { nome: { pt: 'Hambúrguer da casa', en: 'House burger' }, qtd: 2, preco: 3490 },
      { nome: { pt: 'Suco de laranja', en: 'Orange juice' }, qtd: 1, preco: 1200 },
      { nome: { pt: 'Batata frita', en: 'Fries' }, qtd: 1, preco: 1690 }
    ],
    porPessoa: 4935,
    gerencia: { pedidos: 46, tempoCozinhaMin: 14 },
    rotulos: {
      etapas: { pt: ['Mesa', 'Cozinha', 'Garçom', 'Conta', 'Gerência'], en: ['Table', 'Kitchen', 'Waiter', 'Bill', 'Manager'] },
      pedido: { pt: 'Mesa {m} · pedido', en: 'Table {m} · order' },
      enviar: { pt: 'Enviar para a cozinha', en: 'Send to the kitchen' },
      enviado: { pt: 'Pedido enviado', en: 'Order sent' },
      colunas: { pt: ['Na fila', 'Preparando', 'Pronto'], en: ['Queued', 'Cooking', 'Ready'] },
      ticket: { pt: 'Mesa {m}', en: 'Table {m}' },
      aviso: { pt: 'Mesa {m} pronta para servir', en: 'Table {m} ready to serve' },
      agora: { pt: 'agora', en: 'now' },
      conta: { pt: 'Conta da mesa {m}', en: 'Table {m} bill' },
      total: { pt: 'Total', en: 'Total' },
      dividido: { pt: 'Dividida por 2', en: 'Split in 2' },
      cada: { pt: 'cada', en: 'each' },
      fechar: { pt: 'Fechar conta', en: 'Close bill' },
      pedidosHoje: { pt: 'Pedidos hoje', en: 'Orders today' },
      tempoCozinha: { pt: 'Tempo médio de cozinha', en: 'Average kitchen time' },
      maisPedido: { pt: 'Mais pedido', en: 'Most ordered' }
    }
  };

  function demoRestaurante(corpo, ctx) {
    const L = ctx.lang;
    const e = ctx.esc;
    const D = RESTAURANTE;
    const R = (chave) => e(String(D.rotulos[chave][L]).replace('{m}', D.mesa));
    const etapas = D.rotulos.etapas[L];
    const colunas = D.rotulos.colunas[L];
    const total = D.itens.reduce((s, i) => s + i.qtd * i.preco, 0);
    const quieto = parado();
    const linhaItem = (i) => `<li><span>${i.qtd}× ${e(i.nome[L])}</span><b>${reais(i.qtd * i.preco, L)}</b></li>`;
    const resumoTicket = D.itens.map((i) => `${i.qtd}× ${e(i.nome[L])}`).join('<br>');

    corpo.innerHTML = `
      <div class="rs${quieto ? ' rs--parado' : ''}">
        <ol class="rs-etapas" aria-hidden="true">${etapas.map((n, i) => `<li data-etapa="${i}">${e(n)}</li>`).join('')}</ol>
        <div class="rs-palco">
          <section class="rs-cena" data-cena="0">
            <p class="rs-legenda">${e(etapas[0])}</p>
            <div class="rs-aparelho rs-tablet">
              <p class="rs-titulo">${R('pedido')}</p>
              <ul class="rs-lista">${D.itens.map(linhaItem).join('')}</ul>
              <p class="rs-botao" data-enviar>${R('enviar')}</p>
              <p class="rs-ok" data-enviado>${R('enviado')}</p>
            </div>
          </section>
          <section class="rs-cena" data-cena="1">
            <p class="rs-legenda">${e(etapas[1])}</p>
            <div class="rs-aparelho rs-monitor">
              <div class="rs-colunas">${colunas.map((c, i) => `
                <div class="rs-coluna"><span>${e(c)}</span><div class="rs-ticket" data-ticket="${i}"><b>${R('ticket')}</b><small>${resumoTicket}</small></div></div>`).join('')}
              </div>
            </div>
          </section>
          <section class="rs-cena" data-cena="2">
            <p class="rs-legenda">${e(etapas[2])}</p>
            <div class="rs-aparelho rs-celular">
              <div class="rs-notificacao" data-aviso><b>${R('aviso')}</b><small>${R('agora')}</small></div>
              <ul class="rs-lista rs-lista--curta">${D.itens.map((i) => `<li><span>${i.qtd}× ${e(i.nome[L])}</span></li>`).join('')}</ul>
            </div>
          </section>
          <section class="rs-cena" data-cena="3">
            <p class="rs-legenda">${e(etapas[3])}</p>
            <div class="rs-aparelho rs-tablet">
              <p class="rs-titulo">${R('conta')}</p>
              <ul class="rs-lista">${D.itens.map(linhaItem).join('')}</ul>
              <div class="rs-total"><span>${R('total')}</span><b>${reais(total, L)}</b></div>
              <div class="rs-divide" data-divide><span>${R('dividido')}</span><b>${reais(D.porPessoa, L)} ${R('cada')}</b></div>
              <p class="rs-botao">${R('fechar')}</p>
            </div>
          </section>
          <section class="rs-cena" data-cena="4">
            <p class="rs-legenda">${e(etapas[4])}</p>
            <div class="rs-aparelho rs-painel">
              <div class="rs-kpi"><span>${R('pedidosHoje')}</span><b data-pedidos>${quieto ? D.gerencia.pedidos : 0}</b></div>
              <div class="rs-kpi"><span>${R('tempoCozinha')}</span><b>${D.gerencia.tempoCozinhaMin} min</b></div>
              <div class="rs-kpi rs-kpi--largo"><span>${R('maisPedido')}</span><b>${e(D.itens[0].nome[L])}</b></div>
            </div>
          </section>
        </div>
      </div>`;

    if (quieto) return null;

    const raiz = corpo.querySelector('.rs');
    const cenas = Array.from(raiz.querySelectorAll('[data-cena]'));
    const marcar = (i) => raiz.querySelectorAll('[data-etapa]').forEach((el) => el.classList.toggle('is-on', Number(el.dataset.etapa) <= i));
    const tickets = Array.from(raiz.querySelectorAll('[data-ticket]'));
    const pedidos = raiz.querySelector('[data-pedidos]');

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, defaults: { ease: 'power2.out', duration: 0.35 } });
    tl.set(cenas, { autoAlpha: 0 }, 0)
      .set(tickets, { autoAlpha: 0 }, 0)
      .set(raiz.querySelector('[data-enviado]'), { autoAlpha: 0 }, 0)
      .set(raiz.querySelector('[data-divide]'), { autoAlpha: 0 }, 0);

    // 1. mesa: o pedido sai do tablet
    tl.call(() => marcar(0), null, 0)
      .fromTo(cenas[0], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0 }, 0.1)
      .to(raiz.querySelector('[data-enviar]'), { scale: 0.95, duration: 0.12, yoyo: true, repeat: 1 }, 1.2)
      .to(raiz.querySelector('[data-enviado]'), { autoAlpha: 1 }, 1.5)
      .to(cenas[0], { autoAlpha: 0, y: -10 }, 2.6);

    // 2. cozinha: o ticket anda de coluna em coluna
    tl.call(() => marcar(1), null, 2.8)
      .fromTo(cenas[1], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0 }, 2.8)
      .fromTo(tickets[0], { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1 }, 3.0)
      .to(tickets[0], { autoAlpha: 0 }, 3.9)
      .fromTo(tickets[1], { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0 }, 3.9)
      .to(tickets[1], { autoAlpha: 0 }, 4.9)
      .fromTo(tickets[2], { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0 }, 4.9)
      .to(cenas[1], { autoAlpha: 0, y: -10 }, 6.0);

    // 3. garçom: o aviso chega no celular
    tl.call(() => marcar(2), null, 6.2)
      .fromTo(cenas[2], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0 }, 6.2)
      .fromTo(raiz.querySelector('[data-aviso]'), { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, ease: 'back.out(1.6)', duration: 0.5 }, 6.5)
      .to(cenas[2], { autoAlpha: 0, y: -10 }, 8.0);

    // 4. conta: fecha na mesa e divide
    tl.call(() => marcar(3), null, 8.2)
      .fromTo(cenas[3], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0 }, 8.2)
      .fromTo(raiz.querySelector('[data-divide]'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0 }, 9.0)
      .to(cenas[3], { autoAlpha: 0, y: -10 }, 10.4);

    // 5. gerência: o pedido entra na conta do dia
    const p = { n: D.gerencia.pedidos - 1 };
    tl.call(() => marcar(4), null, 10.6)
      .fromTo(cenas[4], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0 }, 10.6)
      .fromTo(p, { n: D.gerencia.pedidos - 1 }, { n: D.gerencia.pedidos, duration: 0.6, onUpdate: () => { pedidos.textContent = Math.round(p.n); } }, 11.1)
      .to(cenas[4], { autoAlpha: 0, y: -10 }, 13.2);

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
    },
    restaurante: {
      titulo: { pt: 'O caminho de um pedido', en: 'The path of an order' },
      selo: ETIQUETA,
      nota: {
        pt: 'O sistema ainda está em desenvolvimento e o código é fechado. As telas foram recriadas em HTML a partir dele; a mesa, o pedido e os números são fictícios.',
        en: 'The system is still in development and the code is closed source. The screens were recreated in HTML from it; the table, the order and the numbers are fictional.'
      },
      dados: RESTAURANTE,
      montar: demoRestaurante
    }
  });
})();
