// ===== app/jogos/[id]/jogar/page.tsx — tela do "jogador" =====
// Server wrapper: resolve o `id` da rota e delega a simulação (client-only,
// com timers) para GamePlayer.

import { notFound } from "next/navigation";
import { GAMES } from "@/lib/data";
import { GamePlayer } from "@/components/game-player";

export function generateStaticParams() {
  return GAMES.map((g) => ({ id: g.id }));
}

export default async function GamePlayerPage(props: PageProps<"/jogos/[id]/jogar">) {
  const { id } = await props.params;
  const game = GAMES.find((g) => g.id === id);
  if (!game) notFound();

  return <GamePlayer game={game} />;
}
