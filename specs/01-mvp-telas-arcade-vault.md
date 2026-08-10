# 01 — MVP das telas do Arcade Vault

**Estado:** Implementado
**Depende de:** —
**Data:** 2026-08-10

**Objetivo:** Portar as 5 telas do protótipo estático (`references/templates/`) para o app real em `app/` (Next.js 16 App Router + Tailwind v4 + TypeScript), reproduzindo fielmente a identidade visual neon/pixel, sem implementar nenhuma lógica de jogo real.

## Escopo

**Dentro do escopo:**

- 5 telas/rotas reais, navegáveis por URL (App Router, sem hash-router):
  - `/` — Biblioteca (catálogo de jogos, busca, filtro por categoria).
  - `/jogos/[id]` — Detalhe do jogo (capa, descrição, stats, ranking do jogo).
  - `/jogos/[id]/jogar` — Tela do "jogador" (HUD, CRT decorativa, simulação visual de partida, modal de fim de jogo).
  - `/login` — Autenticação (login, cadastro, convidado) — mock, sem backend.
  - `/salao-da-fama` — Hall da fama (pódio + ranking por jogo, com abas por jogo).
- Componente de navegação (`Nav`) fixo no topo, com menu mobile (hambúrguer/painel lateral), replicado do protótipo.
- Rodapé replicado do protótipo (texto adaptado para português).
- Dados mock portados 1:1 de `data.jsx` para `lib/data.ts` (8 jogos, categorias, `seededScores`), incluindo tipos TypeScript.
- Sessão mock via `localStorage` (`av_user`, `av_scores`), reproduzindo o comportamento do protótipo: login fake (qualquer usuário loga), modo convidado, sign-out, salvar pontuação ao final da "partida".
- Simulação visual da tela de jogo idêntica ao protótipo: HUD com pontuação subindo automaticamente por intervalo, pausa, botão FIM, modal de fim de jogo com input de nome e "salvar pontuação".
- Capas dos jogos (`cover-bricks`, `cover-tetro`, etc.) recriadas em CSS puro (gradientes/clip-path), sem imagens.
- Tradução de todos os textos de UI do espanhol para português, mantendo tom pixel/arcade (ex.: "INICIAR SESIÓN" → "ENTRAR", "MEJORES PUNTUACIONES" → "MELHORES PONTUAÇÕES").
- Estilo visual (cores neon, scanlines, grid de fundo, fontes pixel/mono, animações CSS) portado de `styles.css` para Tailwind v4 (tokens de tema em `globals.css` + classes utilitárias/CSS onde Tailwind não for prático, ex. clip-path dos botões e covers).
- Responsividade replicando os breakpoints do protótipo (nav mobile, grid de cards, tabela do hall da fama).

**Fora do escopo (adiado):**

- Qualquer jogo jogável de verdade (os 8 jogos do catálogo continuam sendo apenas decorativos/simulados).
- Autenticação real (backend, hashing de senha, sessão server-side, OAuth Google/GitHub — os botões sociais ficam só visuais, sem ação).
- Persistência real de pontuações (banco de dados, API) — continua em `localStorage`, como no protótipo.
- Sistema de créditos/moedas funcional (o contador "CRÉDITOS · 03" no nav continua estático/decorativo).
- Testes automatizados (não há test runner configurado no projeto ainda).
- SEO/metadata avançado, analytics, internacionalização (i18n) formal — o app é só em português.

## Modelo de dados

Dados estáticos em `lib/data.ts`, portados de `data.jsx`:

```ts
export type GameCategory = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";

export interface Game {
  id: string;
  title: string;
  short: string;
  long: string;
  cat: GameCategory;
  cover: string; // chave da classe CSS de capa, ex. "cover-bricks"
  color: "cyan" | "magenta" | "yellow" | "green";
  best: number;
  plays: string;
}

export const GAMES: Game[];
export const CATS: readonly ["TODOS", "ARCADE", "PUZZLE", "SHOOTER", "VERSUS"];

export interface ScoreRow {
  rank: number;
  name: string;
  score: number;
  date: string; // dd/mm/aaaa
}

export function seededScores(seed: number, count?: number): ScoreRow[];
```

Estado de sessão (client-side, via `localStorage`, mesmas chaves do protótipo):

- `av_user`: `{ name: string } | null`.
- `av_scores`: array de `{ game: string; score: number; name: string; at: number }`.

Nenhum outro dado novo é introduzido; não há schema versionado nem migração — é mock local, descartável.

## Plano de implementação

1. **Fundação de tema:** portar tokens de `styles.css` (`--bg`, `--cyan`, `--magenta`, `--yellow`, `--line`, fontes pixel/mono, fundo com grid/scanlines/vinheta, animações `flicker`/`blink`/`pulse`/`gridscroll`) para `app/globals.css` usando `@theme` do Tailwind v4 onde possível; manter CSS bruto para efeitos que Tailwind não cobre (clip-path dos botões, backgrounds gerados das capas). App continua rodando (`npm run dev`) com a Home ainda no scaffold padrão.
2. **Dados mock:** criar `lib/data.ts` com `GAMES`, `CATS`, `seededScores` tipados, portados 1:1 dos valores de `data.jsx` (mesmos 8 jogos, mesmos textos originais em espanhol traduzidos para português nos campos `title`/`short`/`long`).
3. **Sessão mock:** criar `lib/session.ts` (ou hook `useSession`) encapsulando leitura/escrita de `av_user` e `av_scores` no `localStorage`, com fallback seguro (JSON inválido → `null`/`[]`).
4. **Layout raiz:** atualizar `app/layout.tsx` para incluir `Nav` (Client Component) e o rodapé, usando `LayoutProps<"/">` conforme a convenção do Next 16 documentada em `node_modules/next/dist/docs/`.
5. **Nav:** portar `nav.jsx` para `components/nav.tsx`, trocando o roteamento por hash por `next/link`/`usePathname` para destacar o item ativo; menu mobile com o mesmo comportamento de painel deslizante.
6. **Tela Biblioteca (`/`):** portar `biblioteca.jsx` para `app/page.tsx` + `components/game-card.tsx`, com busca e filtro por categoria em client state, grid de cards com tilt no hover.
7. **Tela Detalhe (`/jogos/[id]`):** portar `detalle.jsx` para `app/jogos/[id]/page.tsx`, usando o novo formato de params assíncronos do App Router (conferir `node_modules/next/dist/docs/01-app` para a convenção correta em Next 16); 404 (`notFound()`) quando o `id` não existir em `GAMES`.
8. **Tela Jogar (`/jogos/[id]/jogar`):** portar `reproductor.jsx` para `app/jogos/[id]/jogar/page.tsx` (Client Component), mantendo a simulação de pontuação por `setInterval`, HUD, CRT decorativa e modal de fim de jogo que grava em `av_scores` via `lib/session.ts`.
9. **Tela Login (`/login`):** portar `auth.jsx` para `app/login/page.tsx`, com abas login/cadastro, botão "jogar como convidado" e botões sociais decorativos (sem ação real); ao "logar", grava `av_user` e redireciona para `/`.
10. **Tela Hall da Fama (`/salao-da-fama`):** portar `salon.jsx` para `app/salao-da-fama/page.tsx`, com abas por jogo, pódio top 3 e tabela, incluindo a linha "sua melhor marca" quando há usuário logado.
11. **Polimento final:** revisar responsividade (breakpoints do protótipo), rodar `npm run build` sem erros, conferir que os 5 fluxos de navegação (Nav → cada tela → volta) funcionam de ponta a ponta.

## Critérios de aceitação

- [x] `/` renderiza a Biblioteca com busca por nome e filtro por categoria (`TODOS`, `ARCADE`, `PUZZLE`, `SHOOTER`, `VERSUS`) funcionando sobre os 8 jogos de `lib/data.ts`.
- [x] Clicar em um card ou em "JOGAR" na Biblioteca navega para `/jogos/[id]` com a URL correta do jogo.
- [x] `/jogos/[id]` mostra capa, descrição, tags, estatísticas e ranking (`seededScores`) do jogo; `/jogos/id-inexistente` retorna 404.
- [x] Botão "JOGAR AGORA" em `/jogos/[id]` navega para `/jogos/[id]/jogar`.
- [x] `/jogos/[id]/jogar` mostra HUD (jogador, pontuação, vidas, nível) com pontuação subindo automaticamente; pausa e retomada funcionam; botão "FIM" abre o modal de fim de jogo.
- [x] No modal de fim de jogo, salvar a pontuação grava em `av_scores` no `localStorage` e mostra a confirmação visual (toast "PONTUAÇÃO SALVA").
- [x] `/login` permite login mock (qualquer usuário/senha), cadastro mock, e "jogar como convidado"; após logar, `av_user` é gravado e o usuário é redirecionado para `/`; o Nav passa a mostrar o nome do usuário com opção de sair.
- [x] `/salao-da-fama` mostra abas para cada um dos 8 jogos, pódio top 3 e tabela de ranking; quando há usuário logado, mostra a linha "sua melhor marca".
- [x] O Nav destaca a rota ativa corretamente nas 5 telas e o menu mobile abre/fecha em telas estreitas.
- [x] Todos os textos de UI estão em português.
- [x] `npm run build` conclui sem erros de tipo ou de rota.
- [x] Nenhuma tela depende de rede, API externa ou banco de dados — todo o estado vem de `lib/data.ts` ou `localStorage`.

## Decisões tomadas e descartadas

- **Roteamento por URL real (App Router) em vez do hash-router do protótipo** — decisão do usuário; alinhado com o aviso do `CLAUDE.md` de não portar o hash-router/`localStorage`-como-banco verbatim, e necessário para navegação real (back/forward, links diretos, 404).
- **Sessão e pontuações via `localStorage`, igual ao protótipo** — suficiente para um MVP puramente visual sem backend; descartado usar API/banco real porque o objetivo explícito desta spec é "só a parte visual".
- **Tela de jogo mantém a simulação de pontuação automática e a CRT decorativa** — preserva a experiência do protótipo (incluindo o "fim de jogo" e salvar pontuação) sem implementar nenhuma lógica de jogo de verdade; descartada a alternativa de um placeholder estático porque perderia o fluxo de salvar pontuação que outras telas (detalhe, hall da fama) dependem para fazer sentido.
- **Capas dos jogos em CSS puro, sem imagens** — mantém o app livre de assets externos e reproduz exatamente os padrões do protótipo; descartado usar imagens placeholder por exigir gerar/curar 8 arquivos sem ganho para o MVP.
- **Dados mock em `lib/data.ts` (TypeScript estático) em vez de JSON via Server Component** — mais simples para um catálogo pequeno e fixo; descartado o JSON por adicionar uma camada de leitura de arquivo sem necessidade real.
- **Tradução de todos os textos para português** — decisão do usuário; os nomes técnicos internos (ids dos jogos, chaves CSS como `cover-bricks`) permanecem em espanhol/inglês por serem identificadores internos, não texto de UI.
- **React puro (useState/useMemo/useEffect) em Client Components, sem libs novas de forms/validação** — replica a abordagem do protótipo; descartado adicionar `react-hook-form`/`zod` por ser mock sem validação real, o que tornaria a dependência supérflua.

## Riscos identificados

- **Convenções do Next 16 diferentes do treinamento do modelo** (rotas dinâmicas, `params` assíncronos, `LayoutProps`) — mitigado por consultar `node_modules/next/dist/docs/01-app` antes de implementar cada rota, conforme já indicado no `AGENTS.md`/`CLAUDE.md`.
- **Efeitos visuais complexos do protótipo (clip-path dos botões, grid de fundo animado, CRT com scanlines) podem não ter equivalente direto em utilitários Tailwind** — mitigado por manter CSS customizado em `globals.css` para esses casos pontuais, em vez de forçar tudo em classes utilitárias.
- **Tradução para português pode alterar sutilmente a identidade "arcade" dos textos** (ex. gírias em espanhol como "INSERTA UNA MONEDA PARA JUGAR") — mitigado ao manter o tom pixel/curto e revisar cada string traduzida ao portar cada tela, não em lote.
