# Portfólio — Murilo Soares

Site pessoal de portfólio. Página única, sem framework e sem build: HTML, CSS e JavaScript escritos à mão, servidos estaticamente pelo GitHub Pages. O movimento usa duas bibliotecas, GSAP e Lenis, guardadas no próprio repositório.

*In English: personal portfolio site. Single page, no framework, no build step. Hand-written HTML, CSS and JavaScript served statically by GitHub Pages, with GSAP and Lenis vendored in the repository for the motion.*

**Ao vivo:** https://SoaresM-dev.github.io/portfolio/

---

## O que tem aqui

- **Destaque do Yla PDV.** A janela do PDV fica presa na tela enquanto cinco capítulos rolam ao lado, e cada capítulo troca a tela de dentro. O código do PDV é fechado, então as telas são recriadas em HTML, com dados fictícios.
- **Demos no modal.** As do Aiden, da consulta de CNPJ e do SQL rodam a lógica do repositório no navegador. As do Painel Único e do sistema para restaurantes são telas recriadas e animadas.
- **Rolagem suave e revelações.** Lenis na rolagem, GSAP e ScrollTrigger nas animações. Com movimento reduzido nada anima e tudo fica visível.
- **Bilíngue (PT-BR / EN)** por dicionário em `assets/js/content.js`, trocado em tempo de execução e lembrado entre visitas.
- **Paleta de comandos** (`Ctrl`/`⌘` + `K`, ou `/`) para navegar, abrir links e copiar contato pelo teclado.
- **Filtro de projetos por tecnologia.** Clicar num chip da stack mostra só os projetos que a usam.
- **Acessibilidade:** navegação por teclado, foco visível, `prefers-reduced-motion` respeitado e link de pular navegação.
- **Testes de conteúdo** em `node:test`, sem dependência: a frase, a ordem dos projetos, os dois idiomas, os termos que não podem aparecer e as contas das telas fictícias.

## Estrutura

```
.
├── index.html                  # estrutura da página
├── tests/                      # testes de conteúdo (node:test)
└── assets/
    ├── css/
    │   ├── style.css           # design system em custom properties
    │   ├── destaque-pdv.css    # a seção do Yla PDV
    │   └── demos-animadas.css  # telas recriadas das demos (baixado sob demanda)
    ├── js/
    │   ├── content.js          # TODO o conteúdo: textos PT/EN, números, projetos, stack, trajetória
    │   ├── movimento.js        # Lenis + ScrollTrigger, exposto como window.Movimento
    │   ├── main.js             # i18n, render, filtro, paleta de comandos
    │   ├── destaque-pdv.js     # a seção do Yla PDV
    │   ├── demos.js            # demos do Aiden, do CNPJ e do SQL (sob demanda)
    │   ├── demos-sql.js        # consultas e saídas do repositório de SQL (sob demanda)
    │   └── demos-animadas.js   # demos do Painel Único e do restaurante (sob demanda)
    ├── vendor/                 # GSAP, ScrollTrigger e Lenis, com versão fixa e as licenças
    └── fonts/                  # Atkinson Hyperlegible Next e Hanken Grotesk, com as licenças
```

## Como editar

Quase tudo o que muda com o tempo está em **`assets/js/content.js`**:

| Quero mudar | Onde |
|---|---|
| E-mail, GitHub, LinkedIn | `CONFIG`, no topo do arquivo |
| Uma contagem de testes | `NUMEROS`: a página inteira lê dali |
| Textos fixos da página | `I18N.pt` e `I18N.en` |
| As métricas do topo | `METRICAS` |
| Tecnologias e onde usei cada uma | `STACK` |
| Projetos, números e descrições | `PROJECTS` |
| Os capítulos do destaque do PDV | `PDV_DESTAQUE` |
| Produtos e valores das telas do PDV | `PDV_TELAS` |
| Trajetória | `TIMELINE` |

Adicionar um projeto é acrescentar um objeto em `PROJECTS`. As tags dele passam a funcionar no filtro automaticamente.

## Rodar localmente

Não precisa instalar nada. Basta servir a pasta:

```bash
python -m http.server 8000
# depois abra http://localhost:8000
```

Os testes de conteúdo rodam no Node 22 ou mais novo, sem `npm install`:

```bash
node --test "tests/*.test.mjs"
```

## Publicar no GitHub Pages

1. Crie o repositório `portfolio` na sua conta e envie estes arquivos:

   ```bash
   git init
   git add .
   git commit -m "portfolio: primeira versão"
   git branch -M main
   git remote add origin https://github.com/SoaresM-dev/portfolio.git
   git push -u origin main
   ```

2. Em **Settings → Pages**, escolha **Source: Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em um ou dois minutos o site fica no ar. Cada `git push` republica.

Como é um site estático, não é preciso build nem workflow de Actions.

## Decisões

**Por que sem framework.** A página não tem estado de servidor e quase nenhum estado no cliente. Um framework traria build e dependências para resolver o que `querySelector` já resolve.

**Por que GSAP e Lenis, e sem build.** O destaque do PDV troca a tela da janela conforme a rolagem e mantém a janela presa enquanto o texto passa. Com o ScrollTrigger, cada capítulo vira um gatilho, e o Lenis deixa a rolagem suave sem brigar com ele. As três bibliotecas somam 136 KB, ou 52 KB comprimidas, e ficam em `assets/vendor` com versão fixa. O GitHub Pages continua servindo a pasta como está, sem passo de build.

**Por que telas recriadas, e não gravação.** O código do Yla PDV, do Painel Único e do sistema para restaurantes é fechado, e as gravações reais mostram dados de clientes. As telas foram refeitas em HTML a partir de cada sistema, com produtos e valores inventados, e cada demo avisa isso na própria tela.

**Por que o conteúdo mora em um arquivo de dados.** Portfólio que exige mexer em HTML para trocar um número não é atualizado. Separar conteúdo de estrutura faz a manutenção custar trinta segundos.

**Por que paleta de comandos e não menu hambúrguer decorado.** É a interação que um dev reconhece na hora e usa de fato. Interatividade tem que servir para navegar mais rápido, não para provar que tem JavaScript na página.

## Licença

[MIT](LICENSE) — pode usar o código. O conteúdo (textos, projetos e trajetória) é meu.

Bibliotecas e fontes de terceiros têm as licenças delas: GSAP (Standard No Charge License, gratuita para uso comercial desde a 3.13), Lenis (MIT) e as fontes Atkinson Hyperlegible Next e Hanken Grotesk (SIL Open Font License). Os textos estão em `assets/vendor/LICENCAS.md` e em `assets/fonts/`.
