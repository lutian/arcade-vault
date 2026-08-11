// ===== app/jogos/[id]/page.tsx — Detalhe do jogo =====
// Portado de references/templates/detalle.jsx (GameDetail).

import Link from "next/link";
import { notFound } from "next/navigation";
import { GAMES, seededScores } from "@/lib/data";

export function generateStaticParams() {
  return GAMES.map((g) => ({ id: g.id }));
}

export default async function GameDetailPage(props: PageProps<"/jogos/[id]">) {
  const { id } = await props.params;
  const game = GAMES.find((g) => g.id === id);
  if (!game) notFound();

  const scores = seededScores(id.length * 17 + 3, 10);

  return (
    <div className="av-detail fade-in">
      <div>
        <div className="detail-cover">
          <div className={"cover-bg " + game.cover} />
        </div>
        <div style={{ marginTop: 20 }} className="detail-info">
          <div className="detail-tags">
            <span>{game.cat}</span>
            <span>1 JOGADOR</span>
            <span>TECLADO / TOQUE</span>
            <span>RETRÔ 1985</span>
          </div>
          <h2 className="neon-cyan">{game.title}</h2>
          <p>{game.long}</p>
          <div className="stat-strip">
            <div>
              <div className="l">Partidas</div>
              <div className="v">{game.plays}</div>
            </div>
            <div>
              <div className="l">Melhor global</div>
              <div
                className="v"
                style={{ color: "var(--magenta)", textShadow: "0 0 6px rgba(255,0,110,0.5)" }}
              >
                {game.best.toLocaleString("pt-BR")}
              </div>
            </div>
            <div>
              <div className="l">Dificuldade</div>
              <div
                className="v"
                style={{ color: "var(--yellow)", textShadow: "0 0 6px rgba(245,255,0,0.5)" }}
              >
                ★ ★ ★ ☆ ☆
              </div>
            </div>
          </div>
          <div className="detail-actions">
            <Link href={`/jogos/${game.id}/jogar`} className="btn xl pulse">
              ▶ JOGAR AGORA
            </Link>
            <Link href="/biblioteca" className="btn ghost lg">
              VOLTAR AO VAULT
            </Link>
          </div>
        </div>
      </div>

      <aside>
        <div className="leaderboard">
          <h3>MELHORES PONTUAÇÕES</h3>
          {scores.map((r, i) => (
            <div
              key={r.name}
              className={"lb-row" + (i === 0 ? " top1" : i === 1 ? " top2" : i === 2 ? " top3" : "")}
            >
              <div className="rk">#{String(r.rank).padStart(2, "0")}</div>
              <div className="pl">
                {r.name}
                <div style={{ fontSize: 10, color: "var(--ink-faint)", letterSpacing: "0.1em" }}>
                  {r.date}
                </div>
              </div>
              <div className="sc">{r.score.toLocaleString("pt-BR")}</div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
