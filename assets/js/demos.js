/* ============================================================
   demos.js — a demonstração de cada projeto.

   Carregado **sob demanda**, no primeiro clique em "Demo". A página
   inicial continua com o mesmo peso de antes: quem só lê os cartões
   nunca baixa este arquivo nem o corpus de SQL que vem com ele.

   Regra que vale para todas: a demo diz o que ela é. Cálculo que roda
   de verdade no navegador é anunciado como tal; dado tirado do
   repositório é anunciado como tal; e o que foi reconstruído para
   caber aqui é anunciado como reconstrução. Demonstração que passa
   simulação por execução é a mesma coisa que print de terminal
   falsificado — resolve a primeira impressão e destrói a segunda.
   ============================================================ */
(function () {
  'use strict';

  /* Construtor de nó minúsculo. Usar `textContent` em vez de montar
     string com HTML tira a categoria inteira de erro de escape: nada do
     que o visitante digita chega a ser interpretado como marcação. */
  function el(tag, props, kids) {
    const n = document.createElement(tag);
    if (props) {
      for (const k in props) {
        if (k === 'class') n.className = props[k];
        else if (k === 'text') n.textContent = props[k];
        else if (k === 'html') n.innerHTML = props[k];
        else if (k.startsWith('on')) n.addEventListener(k.slice(2), props[k]);
        else if (props[k] !== null && props[k] !== undefined) n.setAttribute(k, props[k]);
      }
    }
    (kids || []).forEach(c => { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  /** Barra de botões que se comportam como abas de rádio. */
  function abas(itens, aoTrocar) {
    const barra = el('div', { class: 'dm-abas', role: 'tablist' });
    const botoes = itens.map((it, i) => {
      const b = el('button', {
        class: 'dm-aba' + (i === 0 ? ' is-on' : ''), type: 'button', role: 'tab',
        'aria-selected': i === 0 ? 'true' : 'false', text: it.rotulo,
        onclick: () => {
          botoes.forEach(x => { x.classList.remove('is-on'); x.setAttribute('aria-selected', 'false'); });
          b.classList.add('is-on'); b.setAttribute('aria-selected', 'true');
          aoTrocar(it, i);
        }
      });
      barra.appendChild(b);
      return b;
    });
    return barra;
  }

  const bloco = (titulo, ...kids) => el('div', { class: 'dm-bloco' }, [
    titulo ? el('h4', { class: 'dm-h', text: titulo }) : null, ...kids
  ]);

  const linhaChave = (k, v, classe) => el('div', { class: 'dm-kv' + (classe ? ' ' + classe : '') }, [
    el('span', { class: 'dm-k', text: k }), el('span', { class: 'dm-v mono', text: v })
  ]);

  /* ============================================================
     1. Aiden — o roteador de intenção
     ============================================================ */

  /* Os padrões abaixo são uma **amostra reduzida**: o sistema real tem 27
     skills, cada uma declarando os próprios padrões. O que está reproduzido
     fielmente é a mecânica da decisão — a normalização e o limiar de
     confiança de 0,7 são os do `core/roteador.py`. */
  const PADROES = [
    { skill: 'hora_data',  nome: { pt: 'Hora e data', en: 'Time and date' },     re: /\b(que horas|qual a hora|que dia e hoje|qual a data)\b/, conf: 1.0 },
    { skill: 'timer',      nome: { pt: 'Timer e pomodoro', en: 'Timer and pomodoro' }, re: /\b(pomodoro|timer|\d+ ?minutos?)\b/, conf: 0.95 },
    { skill: 'lembretes',  nome: { pt: 'Lembretes', en: 'Reminders' },           re: /\b(lembrete|me lembra|lembra de)\b/, conf: 0.9 },
    { skill: 'musica',     nome: { pt: 'Música', en: 'Music' },                  re: /\b(toca|tocar|musica|pausa|proxima faixa)\b/, conf: 0.85 },
    { skill: 'tarefas',    nome: { pt: 'Tarefas', en: 'Tasks' },                 re: /\b(tarefa|tarefas|anota|anotar)\b/, conf: 0.85 },
    { skill: 'sistema',    nome: { pt: 'Sistema', en: 'System' },                re: /\b(abrir|abre|fechar|volume)\b/, conf: 0.8 },
    { skill: 'encerrar',   nome: { pt: 'Encerrar', en: 'Shut down' },            re: /\b(desliga|encerrar|tchau|ate logo)\b/, conf: 1.0 }
  ];
  const LIMIAR = 0.7;

  /* Igual à `normalizar()` do roteador: minúsculas, sem acento, espaços
     simples. Existe porque o transcritor troca acentuação e pontuação, e
     um padrão que só casa com o texto perfeito não casa quase nunca. */
  function normalizar(texto) {
    return texto.toLowerCase().trim()
      .normalize('NFD').replace(/\p{M}/gu, '')
      .replace(/\s+/g, ' ');
  }

  function rotear(texto) {
    const limpo = normalizar(texto);
    let melhor = null;
    for (const p of PADROES) {
      if (p.re.test(limpo) && (melhor === null || p.conf > melhor.conf)) melhor = p;
    }
    return { limpo, padrao: melhor, viaSkill: melhor !== null && melhor.conf >= LIMIAR };
  }

  const EXEMPLOS_AIDEN = [
    'Que horas são agora?',
    'Inicia um pomodoro',
    'Me lembra de ligar pro cliente',
    'O que você acha de aprender Rust?'
  ];

  function demoAiden(host, ctx) {
    const T = ctx.lang === 'en' ? {
      titulo: 'Type a command — the router decides',
      dica: 'Or pick one of the examples. The assistant works in Portuguese — these are real trigger phrases, not translated ones.',
      normal: 'normalized', padrao: 'matched pattern', conf: 'confidence',
      nenhum: 'no pattern above the threshold',
      caminho: 'path taken', skill: 'Skill answers locally', llm: 'Falls through to the local LLM',
      custo: 'cost', enviar: 'Route'
    } : {
      titulo: 'Digite um comando — o roteador decide',
      dica: 'Ou escolha um dos exemplos.',
      normal: 'normalizado', padrao: 'padrão casado', conf: 'confiança',
      nenhum: 'nenhum padrão acima do limiar',
      caminho: 'caminho tomado', skill: 'A skill responde localmente', llm: 'Cai para o LLM local',
      custo: 'custo', enviar: 'Rotear'
    };

    const saida = el('div', { class: 'dm-saida' });
    const campo = el('input', {
      class: 'dm-input', type: 'text', value: EXEMPLOS_AIDEN[0],
      'aria-label': T.titulo, spellcheck: 'false'
    });

    function desenhar() {
      const r = rotear(campo.value);
      saida.textContent = '';

      const passos = el('ol', { class: 'dm-passos' }, [
        el('li', {}, [el('span', { class: 'dm-k', text: T.normal }), el('code', { class: 'mono', text: r.limpo || '—' })]),
        el('li', {}, [
          el('span', { class: 'dm-k', text: T.padrao }),
          el('code', { class: 'mono', text: r.padrao ? r.padrao.skill : T.nenhum })
        ]),
        el('li', {}, [
          el('span', { class: 'dm-k', text: T.conf }),
          el('code', { class: 'mono', text: r.padrao ? r.padrao.conf.toFixed(2) + ' ≥ ' + LIMIAR.toFixed(2) : '< ' + LIMIAR.toFixed(2) })
        ])
      ]);

      const via = el('div', { class: 'dm-rota ' + (r.viaSkill ? 'is-skill' : 'is-llm') }, [
        el('span', { class: 'dm-rota__nome', text: r.viaSkill ? T.skill : T.llm }),
        el('span', { class: 'dm-rota__meta mono', text: r.viaSkill ? '~0,1 s' : '~3 s' })
      ]);

      saida.appendChild(passos);
      saida.appendChild(el('div', { class: 'dm-k dm-k--sec', text: T.caminho }));
      saida.appendChild(via);
    }

    campo.addEventListener('input', desenhar);

    const chips = el('div', { class: 'dm-chips' }, EXEMPLOS_AIDEN.map(ex =>
      el('button', { class: 'dm-chip', type: 'button', text: ex, onclick: () => { campo.value = ex; desenhar(); } })
    ));

    host.appendChild(bloco(T.titulo,
      el('div', { class: 'dm-linha' }, [campo]),
      el('p', { class: 'dm-nota', text: T.dica }),
      chips
    ));
    host.appendChild(saida);
    desenhar();
  }

  /* ============================================================
     2. Consulta de CNPJ — a validação, rodando aqui
     ============================================================ */

  const PESOS_1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const PESOS_2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  const apenasDigitos = (s) => s.replace(/\D/g, '');

  function digitoVerificador(digitos, pesos) {
    const soma = pesos.reduce((acc, peso, i) => acc + peso * (digitos[i] || 0), 0);
    const resto = soma % 11;
    return { soma, resto, digito: resto < 2 ? 0 : 11 - resto };
  }

  function analisarCnpj(entrada) {
    const limpo = apenasDigitos(entrada);
    if (limpo.length !== 14) return { limpo, erro: 'tamanho' };
    if (/^(\d)\1{13}$/.test(limpo)) return { limpo, erro: 'repetido' };
    const d = [...limpo].map(Number);
    const p = digitoVerificador(d, PESOS_1);
    const s = digitoVerificador(d, PESOS_2);
    return { limpo, primeiro: p, segundo: s, valido: p.digito === d[12] && s.digito === d[13], d };
  }

  const formatarCnpj = (s) => {
    const d = apenasDigitos(s);
    return d.length !== 14 ? s : `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
  };

  const EXEMPLOS_CNPJ = [
    { rotulo: { pt: 'válido', en: 'valid' }, v: '19.131.243/0001-97' },
    { rotulo: { pt: 'dígito trocado', en: 'wrong digit' }, v: '19.131.243/0001-98' },
    { rotulo: { pt: 'repetido', en: 'repeated' }, v: '00.000.000/0000-00' },
    { rotulo: { pt: 'curto', en: 'too short' }, v: '19.131.243' }
  ];

  function demoCnpj(host, ctx) {
    const tx = ctx.tx;
    const T = ctx.lang === 'en' ? {
      titulo: 'Check digits, computed in your browser',
      sub: 'This is the repository algorithm, running for real — nothing is sent anywhere.',
      soma: 'weighted sum', resto: 'remainder mod 11', esperado: 'expected digit', encontrado: 'digit found',
      primeiro: 'First check digit', segundo: 'Second check digit',
      valido: 'Valid — worth a network call', invalido: 'Invalid — no network call is made',
      curto: 'Needs fourteen digits.', repetido: 'Fourteen repeated digits pass the arithmetic by accident. The algorithm rejects them explicitly.',
      porque: 'Why validate before calling: the provider is a free, volunteer-run public service. Sending it a number arithmetic already proves wrong burns someone else\'s quota — and hands the user a network error when the honest answer is "those digits do not add up".',
      resposta: 'What the API would return'
    } : {
      titulo: 'Dígito verificador, calculado no seu navegador',
      sub: 'É o algoritmo do repositório, rodando de verdade — nada é enviado para lugar nenhum.',
      soma: 'soma ponderada', resto: 'resto por 11', esperado: 'dígito esperado', encontrado: 'dígito informado',
      primeiro: 'Primeiro verificador', segundo: 'Segundo verificador',
      valido: 'Válido — vale a chamada de rede', invalido: 'Inválido — nenhuma chamada de rede é feita',
      curto: 'Precisa dos catorze dígitos.', repetido: 'Catorze dígitos repetidos passam na aritmética por acidente. O algoritmo recusa explicitamente.',
      porque: 'Por que validar antes de chamar: o fornecedor é um serviço público e gratuito, mantido por voluntários. Mandar para lá um número que a aritmética já prova inválido gasta cota de terceiro com lixo — e ainda devolve ao usuário um erro de rede quando a resposta certa é "esses dígitos não fecham".',
      resposta: 'O que a API devolveria'
    };

    const saida = el('div', { class: 'dm-saida' });
    const campo = el('input', {
      class: 'dm-input mono', type: 'text', value: EXEMPLOS_CNPJ[0].v,
      'aria-label': T.titulo, spellcheck: 'false', inputmode: 'numeric', maxlength: '18'
    });

    function passo(rotulo, r, informado) {
      return el('div', { class: 'dm-calc' }, [
        el('span', { class: 'dm-k', text: rotulo }),
        linhaChave(T.soma, String(r.soma)),
        linhaChave(T.resto, String(r.resto)),
        linhaChave(T.esperado, String(r.digito)),
        linhaChave(T.encontrado, String(informado), r.digito === informado ? 'is-ok' : 'is-bad')
      ]);
    }

    function desenhar() {
      const a = analisarCnpj(campo.value);
      saida.textContent = '';

      if (a.erro === 'tamanho') { saida.appendChild(el('p', { class: 'dm-aviso', text: T.curto })); return; }
      if (a.erro === 'repetido') {
        saida.appendChild(el('div', { class: 'dm-veredito is-bad', text: T.invalido }));
        saida.appendChild(el('p', { class: 'dm-nota', text: T.repetido }));
        return;
      }

      saida.appendChild(el('div', { class: 'dm-calcs' }, [
        passo(T.primeiro, a.primeiro, a.d[12]),
        passo(T.segundo, a.segundo, a.d[13])
      ]));
      saida.appendChild(el('div', { class: 'dm-veredito ' + (a.valido ? 'is-ok' : 'is-bad'), text: a.valido ? T.valido : T.invalido }));

      if (a.valido) {
        saida.appendChild(el('div', { class: 'dm-k dm-k--sec', text: T.resposta }));
        saida.appendChild(el('pre', { class: 'dm-json mono', text: JSON.stringify({
          empresa: {
            cnpj: a.limpo,
            cnpjFormatado: formatarCnpj(a.limpo),
            razaoSocial: '…',
            situacao: 'ATIVA',
            porte: 'DEMAIS',
            municipio: '…', uf: '..'
          },
          origem: 'fornecedor',
          consultadoEm: new Date().toISOString()
        }, null, 2) }));
      }
      saida.appendChild(el('p', { class: 'dm-nota', text: T.porque }));
    }

    campo.addEventListener('input', desenhar);

    host.appendChild(bloco(T.titulo,
      el('div', { class: 'dm-linha' }, [campo]),
      el('p', { class: 'dm-nota', text: T.sub }),
      el('div', { class: 'dm-chips' }, EXEMPLOS_CNPJ.map(ex =>
        el('button', { class: 'dm-chip', type: 'button', text: tx(ex.rotulo), onclick: () => { campo.value = ex.v; desenhar(); } })
      ))
    ));
    host.appendChild(saida);
    desenhar();
  }

  /* ============================================================
     3. SQL — as dez perguntas, com a saída que a CI confere
     ============================================================ */

  const PERGUNTAS_EN = {
    '01': 'What did each lead cost, per client, over the last 30 days?',
    '02': 'Which campaigns return more than they cost (ROAS)?',
    '03': 'Is cost per lead rising or falling month over month?',
    '04': 'At which stage does each campaign lose people?',
    '05': 'What is the best campaign for each client?',
    '06': 'Where am I spending with no return?',
    '07': 'On which weekday is a lead cheapest?',
    '08': 'How long does a lead take to become a sale?',
    '09': 'Which active client stopped receiving leads?',
    '10': 'Who is going to blow the budget, and on what day?'
  };

  function demoSql(host, ctx) {
    const T = ctx.lang === 'en' ? {
      titulo: 'Pick a client-meeting question',
      saida: 'Output', linhas: 'rows', vazio: 'SQL corpus unavailable.',
      nota: 'The query and the output are the repository files, verbatim. Only the question labels are translated. CI runs each query against a freshly seeded PostgreSQL and fails if the output differs by one character.'
    } : {
      titulo: 'Escolha uma pergunta de reunião de cliente',
      saida: 'Saída', linhas: 'linhas', vazio: 'Corpus de SQL indisponível.',
      nota: 'A consulta e a saída são os arquivos do repositório. A CI roda a consulta contra um PostgreSQL recém-semeado e reprova se a saída diferir num caractere.'
    };

    if (typeof SQL_DEMO === 'undefined' || !SQL_DEMO.length) {
      host.appendChild(el('p', { class: 'dm-aviso', text: T.vazio }));
      return;
    }

    const palco = el('div', { class: 'dm-saida' });

    function pintar(q) {
      palco.textContent = '';
      palco.appendChild(el('div', { class: 'dm-chips dm-chips--tec' },
        q.tecnicas.map(t => el('span', { class: 'dm-tec mono', text: t }))));
      palco.appendChild(el('div', { class: 'dm-k dm-k--sec', text: q.arquivo }));
      palco.appendChild(el('pre', { class: 'dm-sql mono', text: q.sql }));

      const tabela = el('table', { class: 'dm-tab' }, [
        el('thead', {}, [el('tr', {}, q.colunas.map(c => el('th', { text: c })))]),
        el('tbody', {}, q.linhas.map(l => el('tr', {}, l.map((v, i) =>
          el('td', { class: /^-?[\d.,]*$/.test(v) && v !== '' ? 'num' : '', text: v === '' ? '—' : v })
        ))))
      ]);
      palco.appendChild(el('div', { class: 'dm-k dm-k--sec', text: T.saida + ' · ' + q.linhas.length + ' ' + T.linhas }));
      palco.appendChild(el('div', { class: 'dm-rolagem' }, [tabela]));
    }

    const lista = el('ol', { class: 'dm-perguntas' }, SQL_DEMO.map((q, i) => {
      const b = el('button', {
        class: 'dm-pergunta' + (i === 0 ? ' is-on' : ''), type: 'button',
        onclick: () => {
          [...lista.querySelectorAll('.dm-pergunta')].forEach(x => x.classList.remove('is-on'));
          b.classList.add('is-on');
          pintar(q);
        }
      }, [
        el('span', { class: 'dm-num mono', text: q.id }),
        el('span', { text: (ctx.lang === 'en' && PERGUNTAS_EN[q.id]) || q.pergunta })
      ]);
      return el('li', {}, [b]);
    }));

    host.appendChild(bloco(T.titulo, lista, el('p', { class: 'dm-nota', text: T.nota })));
    host.appendChild(palco);
    pintar(SQL_DEMO[0]);
  }

  /* ============================================================
     O registro
     ============================================================ */

  window.DEMOS = {
    'aiden': {
      titulo: { pt: 'Roteador de intenção', en: 'Intent router' },
      selo: { pt: 'interativo', en: 'interactive' },
      nota: {
        pt: 'A decisão roda aqui: normalização e limiar de confiança são os do `core/roteador.py`, e os dois custos (~0,1 s numa skill, ~3 s no LLM) são os documentados no código. Os padrões aqui são uma amostra — o sistema real tem 27 skills e roda inteiro offline, fora do navegador.',
        en: 'The decision runs here: normalization and the confidence threshold come from `core/roteador.py`, and both costs (~0.1 s in a skill, ~3 s in the LLM) are the ones documented in the code. The patterns here are a sample — the real system has 27 skills and runs entirely offline, outside the browser.'
      },
      montar: demoAiden
    },
    'consulta-cnpj': {
      titulo: { pt: 'O dígito verificador, calculado aqui', en: 'The check digit, computed here' },
      selo: { pt: 'roda de verdade', en: 'really runs' },
      nota: {
        pt: 'O algoritmo é o do repositório, portado sem mudança de regra: pesos, resto por 11 e a recusa dos catorze dígitos repetidos. Nada sai do seu navegador. O corpo da resposta é o formato que a API devolve, com os campos de exemplo.',
        en: 'The algorithm is the repository one, ported without changing a rule: weights, remainder mod 11, and the explicit rejection of fourteen repeated digits. Nothing leaves your browser. The response body is the shape the API returns, with placeholder fields.'
      },
      montar: demoCnpj
    },
    'sql-trafego': {
      titulo: { pt: 'Dez perguntas, dez saídas conferidas', en: 'Ten questions, ten checked outputs' },
      selo: { pt: 'dados reais', en: 'real data' },
      nota: {
        pt: 'Consultas e saídas são os arquivos do repositório, lidos de `consultas/` e `esperado/`. São exatamente os que a CI compara a cada push contra um PostgreSQL recém-semeado.',
        en: 'Queries and outputs are the repository files, read from `consultas/` and `esperado/`. They are exactly what CI compares on every push against a freshly seeded PostgreSQL.'
      },
      montar: demoSql
    },
  };
})();
