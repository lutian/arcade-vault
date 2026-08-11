// ===== components/game-player.tsx — tela de "jogar" (simulação visual) =====
// Portado de references/templates/reproductor.jsx (GamePlayer). Não há
// nenhum jogo real: pontuação, nível e inimigos são só decoração/mock.

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Game } from "@/lib/data";
import { saveScore, useSession } from "@/lib/session";

export function GamePlayer({ game }: { game: Game }) {
  const router = useRouter();
  const { user } = useSession();

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [paused, setPaused] = useState(false);
  const [over, setOver] = useState(false);
  // `null` = ainda não editado pelo jogador; usa o nome da sessão (ou "CONVIDADO").
  const [nameOverride, setNameOverride] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const name = nameOverride ?? user?.name ?? "CONVIDADO";
  // Nível é inteiramente derivado da pontuação — sem estado próprio.
  const level = Math.floor(score / 2500) + 1;

  useEffect(() => {
    if (over || paused) return;
    const t = setInterval(() => {
      setScore((s) => s + Math.floor(10 + Math.random() * 90));
    }, 220);
    return () => clearInterval(t);
  }, [over, paused]);

  const endGame = () => setOver(true);
  const restart = () => {
    setScore(0);
    setLives(3);
    setPaused(false);
    setOver(false);
    setSaved(false);
  };

  return (
    <div className="av-player fade-in">
      <div className="player-hud">
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <div className="hud-stat">
            <div className="l">Jogador</div>
            <div className="v" style={{ color: "var(--ink)" }}>
              {name}
            </div>
          </div>
          <div className="hud-stat">
            <div className="l">Pontuação</div>
            <div className="v">{score.toLocaleString("pt-BR")}</div>
          </div>
          <div className="hud-stat lives">
            <div className="l">Vidas</div>
            <div className="v">{"♥ ".repeat(lives).trim() || "—"}</div>
          </div>
          <div className="hud-stat level">
            <div className="l">Nível</div>
            <div className="v">{String(level).padStart(2, "0")}</div>
          </div>
        </div>
        <div className="hud-actions">
          <button className="btn yellow" onClick={() => setPaused((p) => !p)}>
            {paused ? "RETOMAR" : "PAUSA"}
          </button>
          <button className="btn magenta" onClick={endGame}>
            FIM
          </button>
          <button className="btn ghost" onClick={() => router.push(`/jogos/${game.id}`)}>
            SAIR
          </button>
        </div>
      </div>

      <div className="crt">
        <div className="crt-screen">
          <div className="game-arena">
            <div className="grid-floor" />
            <div className="enemy e1" />
            <div className="enemy e2" />
            <div className="enemy e3" />
            <div className="player-ship" />
          </div>
          {paused && (
            <div className="crt-content" style={{ background: "rgba(0,0,0,0.6)", zIndex: 5 }}>
              <div>
                <div className="pixel neon-yellow" style={{ fontSize: 22 }}>
                  EM PAUSA
                </div>
                <div
                  className="mono"
                  style={{ fontSize: 11, color: "var(--ink-dim)", marginTop: 10, letterSpacing: "0.16em" }}
                >
                  APERTE RETOMAR PARA CONTINUAR
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="crt-bottom">
          <span className="led">SINAL OK</span>
          <span>{game.title} · CRT-83 · 60 HZ</span>
          <span>CARGA · 1MB</span>
        </div>
      </div>

      {over && (
        <div className="modal-bd">
          <div className="modal">
            <h2>FIM DE JOGO</h2>
            <div className="final-label">PONTUAÇÃO FINAL</div>
            <div className="final">{score.toLocaleString("pt-BR")}</div>
            {!saved ? (
              <div className="input-row">
                <input
                  value={name}
                  onChange={(e) => setNameOverride(e.target.value.toUpperCase().slice(0, 10))}
                  placeholder="SUAS INICIAIS"
                />
                <button
                  className="btn yellow"
                  onClick={() => {
                    saveScore({ game: game.id, score, name });
                    setSaved(true);
                  }}
                >
                  SALVAR PONTUAÇÃO
                </button>
              </div>
            ) : (
              <div className="toast-saved">▸ PONTUAÇÃO SALVA_</div>
            )}
            <div className="actions">
              <button className="btn" onClick={restart}>
                JOGAR DE NOVO
              </button>
              <button className="btn magenta" onClick={() => router.push("/biblioteca")}>
                VOLTAR AO VAULT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
