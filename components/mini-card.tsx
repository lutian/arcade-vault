// ===== components/mini-card.tsx — card compacto de jogo (prévia da Home) =====
// Portado de home.jsx (MiniCard).

import Link from "next/link";
import type { Game } from "@/lib/data";

export function MiniCard({ game }: { game: Game }) {
  return (
    <Link href={`/jogos/${game.id}`} className="mini-card">
      <div className="mini-cover">
        <div className={"cover-bg " + game.cover} />
      </div>
      <div className="mini-meta">
        <div className="mini-title">{game.title}</div>
        <div className="mini-cat">{game.cat}</div>
      </div>
    </Link>
  );
}
