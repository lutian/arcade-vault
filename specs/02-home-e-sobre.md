# 02 — Home e Sobre (novas telas de landing e contato)

**Estado:** Implementado
**Depende de:** SPEC 01
**Data:** 2026-08-10

**Objetivo:** Adicionar as telas "Início" (landing/Home) e "Sobre" (about + contato) definidas em `references/home-about/`, movendo a Biblioteca de `/` para `/biblioteca` e verificando fidelidade visual com o protótipo via Playwright MCP.

## Escopo

**Dentro do escopo:**

- Nova rota `/` — Home/landing, portada de `references/home-about/home.jsx`: hero com título animado, silhuetas SVG flutuantes decorativas, seção "por que Arcade Vault" (4 feature cards), prévia de jogos (6 primeiros de `GAMES`), seção de estatísticas, seção "atividade ao vivo" (ticker de últimas pontuações + top jogadores do dia), seção de preços (plano único gratuito + FAQ), CTA final.
- Nova rota `/sobre` — About/contato, portada de `references/home-about/about.jsx`: hero de missão, 3 highlights, divisor decorativo animado, formulário de contato (nome/email/mensagem) com simulação de envio em estilo terminal (sem chamada de rede real).
- Rota atual `/` (Biblioteca) move para `/biblioteca`, mantendo toda a funcionalidade da SPEC 01 (busca, filtro por categoria) inalterada — só muda o path.
- `components/nav.tsx` atualizado para refletir `references/home-about/nav.jsx`: adiciona links "Início" e "Sobre" (desktop e painel mobile), logo passa a apontar para `/` (Home), item "Biblioteca" aponta para `/biblioteca`, lógica de rota ativa ajustada (`/jogos/*` continua ativando "Biblioteca").
- Todos os links internos que hoje apontam para `/` como Biblioteca (`app/salao-da-fama/page.tsx`, `app/jogos/[id]/page.tsx`, `components/game-player.tsx`, `app/login/page.tsx` pós-login) passam a apontar para `/biblioteca`.
- Estilos novos (`.home-*`, `.about-*`, `.mini-*`, `.feature-*`, `.stat-*`, `.activity-*`, `.ticker`, `.top-*`, `.pricing-*`, `.price-*`, `.faq-*`, `.highlight-*`, `.contact-*`, `.terminal-success`, animações `reveal`/`in`, `bounce`, etc.) portados de `references/home-about/styles.css` (diff contra `references/templates/styles.css`) para `app/globals.css`.
- Ícones SVG pixelados decorativos (`FeatureIcon`, `HighlightIcon`, silhuetas flutuantes, `MiniCard`) portados como componentes React em TSX.
- Animação de "reveal on scroll" (`IntersectionObserver` + classe `.reveal`/`.in`) portada como hook reutilizável (`useReveal`), client-side.
- Seção "atividade ao vivo" da Home usa os títulos reais dos 8 jogos de `lib/data.ts` no lugar dos nomes fictícios em espanhol do protótipo (pontuações, nomes de jogadores fictícios e "há X min" continuam mockados/estáticos, sem gerar dados novos).
- Tradução de todos os textos de UI do espanhol para português, mesmo padrão da SPEC 01 (ex.: "INSERTA UNA MONEDA" → "INSIRA UMA MOEDA", "ACERCA DE" → "SOBRE").
- Verificação visual com o MCP do Playwright: abrir `references/home-about/arcade-vault-standalone.html` (via `file://`, protótipo autônomo já com o nav novo) e o app real em `npm run dev` lado a lado, comparar screenshots das telas Home e Sobre (desktop e mobile) para confirmar fidelidade de layout/cores/animações.

**Fora do escopo (adiado):**

- Envio real do formulário de contato (API, e-mail, banco de dados) — permanece uma simulação visual em estilo terminal, sem persistir nada em `localStorage` nem chamar rede.
- Dados reais de "atividade ao vivo" e "top jogadores" (continuam mockados/estáticos, não conectados a `av_scores`).
- Qualquer nova lógica de negócio, autenticação ou persistência além do que já existe na SPEC 01.
- Testes automatizados (não há test runner configurado).

## Modelo de dados

Nenhum dado novo é introduzido. A seção "atividade ao vivo" da Home usa um array local estático (mock, não exportado de `lib/data.ts`) que referencia os títulos de `GAMES` por nome; não há schema novo nem persistência.

## Plano de implementação

1. **CSS:** portar as seções novas do diff entre `references/home-about/styles.css` e `references/templates/styles.css` (`.home-*`, `.about-*`, `.mini-*`, `.feature-*`, `.stat-*`, `.activity-*`, `.pricing-*`, `.highlight-*`, `.contact-*`, `.terminal-success`, keyframes `bounce`/`reveal`, etc.) para `app/globals.css`. App continua buildando normalmente.
2. **Mover Biblioteca:** mover o conteúdo atual de `app/page.tsx` para `app/biblioteca/page.tsx` (mesma lógica, sem alterações funcionais).
3. **Atualizar links internos:** trocar `href="/"`/`router.push("/")` por `/biblioteca` em `app/salao-da-fama/page.tsx`, `app/jogos/[id]/page.tsx`, `components/game-player.tsx` e `app/login/page.tsx` (redirecionamento pós-login/cadastro/convidado).
4. **Nav:** atualizar `components/nav.tsx` — logo aponta para `/`, adicionar links "Início" (`/`) e "Sobre" (`/sobre`) no desktop e no painel mobile, "Biblioteca" aponta para `/biblioteca`, `isActive` cobre `/jogos/*` e `/jogos/*/jogar` como "Biblioteca".
5. **Componentes auxiliares:** criar `components/floating-silhouettes.tsx` (SVGs decorativos do hero), `components/feature-icon.tsx`, `components/highlight-icon.tsx`, `components/mini-card.tsx` (card compacto de jogo na prévia da Home) e hook `lib/use-reveal.ts` (IntersectionObserver para animação de entrada por scroll).
6. **Tela Home (`app/page.tsx` novo):** portar `home.jsx` — hero, seção "por que Arcade Vault" (4 features), prévia de jogos (6 primeiros de `GAMES`, linkando para `/jogos/[id]`), estatísticas, atividade ao vivo (ticker + top jogadores com títulos reais dos jogos), preços/FAQ, CTA final. Textos traduzidos para português.
7. **Tela Sobre (`app/sobre/page.tsx`):** portar `about.jsx` — hero de missão, 3 highlights, divisor animado, formulário de contato com validação simples (campos vazios → shake) e simulação de envio em estilo terminal (delay visual + mensagem de sucesso), sem chamada de rede. Textos traduzidos para português.
8. **Verificação visual (Playwright MCP):** com `npm run dev` rodando, abrir `references/home-about/arcade-vault-standalone.html` via `file://` e a app real; navegar até Home e Sobre em ambos, tirar screenshots em viewport desktop (ex. 1280px) e mobile (ex. 390px), comparar visualmente layout, cores, espaçamento e presença dos elementos-chave (hero, feature cards, ticker, pricing, formulário de contato). Ajustar CSS/estrutura até a fidelidade estar aceitável.
9. **Polimento final:** `npm run build` sem erros; conferir que os 7 fluxos de navegação (Nav → Início, Biblioteca, Salão da Fama, Sobre, Login, jogo → detalhe → jogar) funcionam de ponta a ponta.

## Critérios de aceitação

- [x] `/` renderiza a Home (hero, features, prévia de jogos, estatísticas, atividade ao vivo, preços/FAQ, CTA final), toda em português.
- [x] `/biblioteca` renderiza o que antes estava em `/` (busca + filtro por categoria), sem alteração funcional em relação à SPEC 01.
- [x] `/sobre` renderiza a tela Sobre com hero de missão, highlights, e formulário de contato funcional (mock): campos vazios disparam efeito de shake; preenchido e enviado, mostra a simulação de terminal com mensagem de sucesso e permite "enviar outra mensagem".
- [x] O Nav mostra 4 itens (Início, Biblioteca, Salão da Fama, Sobre) no desktop e no menu mobile, com a rota ativa destacada corretamente nas 7 telas do app (incluindo `/jogos/[id]` e `/jogos/[id]/jogar` destacando "Biblioteca").
- [x] O logo do Nav navega para `/` (Home).
- [x] Todos os links que antes apontavam para `/` como Biblioteca (Salão da Fama "voltar", Detalhe do jogo "voltar", sair do jogo, pós-login/cadastro/convidado) agora apontam para `/biblioteca`.
- [x] A seção "atividade ao vivo" da Home usa nomes de jogos que existem em `lib/data.ts` (não os nomes fictícios do protótipo original).
- [x] Animações de "reveal on scroll" funcionam nas seções da Home e no divisor da tela Sobre.
- [x] Comparação via Playwright MCP entre `references/home-about/arcade-vault-standalone.html` (file://) e o app real (`npm run dev`) mostra fidelidade visual equivalente nas telas Home e Sobre, em desktop e mobile.
- [x] `npm run build` conclui sem erros de tipo ou de rota.
- [x] Nenhuma tela nova depende de rede, API externa ou banco de dados.

## Decisões tomadas e descartadas

- **`/` passa a ser a Home, Biblioteca move para `/biblioteca`** — decisão do usuário, replica fielmente a estrutura de navegação do protótipo atualizado (`nav.jsx` trata "home" e "biblioteca" como itens distintos); descartada a alternativa de manter `/` como Biblioteca e criar Home em outra rota por divergir do protótipo, que é a spec funcional do projeto.
- **Rota `/sobre`** — decisão do usuário; termo mais natural em pt-BR do que a tradução literal "acerca-de".
- **Formulário de contato: mock idêntico ao protótipo, sem persistência nem rede** — decisão do usuário; mantém consistência com o padrão "tudo mock/visual" já estabelecido na SPEC 01, e evita introduzir uma camada de backend/API fora do escopo deste MVP.
- **Nomes de jogos na "atividade ao vivo" trocados pelos títulos reais de `lib/data.ts`** — decisão do usuário; evita a inconsistência de mostrar nomes de jogos ("Caída", "Glotón") que não existem no catálogo real do app.
- **Verificação visual via Playwright comparando `arcade-vault-standalone.html` (file://) com o app real** — decisão do usuário; é o único artefato de referência executável disponível (o protótipo não roda como servidor), permitindo comparação screenshot a screenshot sem infraestrutura adicional.
- **Tradução de todos os textos para português, mesmo padrão da SPEC 01** — decisão do usuário; mantém consistência de idioma em todo o app.

## Riscos identificados

- **Fidelidade visual de efeitos complexos (silhuetas SVG flutuantes com animação, ticker com scroll/animação por linha, divisor de pixels animado)** — mitigado pela verificação explícita via Playwright MCP no passo 8, ajustando CSS até a comparação ficar aceitável, em vez de assumir que a portagem 1:1 do CSS é suficiente.
- **Mudar a rota `/` de Biblioteca para Home pode quebrar links externos ou bookmarks (não há redirect de compatibilidade nesta spec)** — aceito como risco menor por ser um app mock/MVP sem usuários reais em produção ainda.
