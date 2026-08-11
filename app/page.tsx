// ===== app/page.tsx — Home (landing) =====
// Portado de references/home-about/home.jsx. Textos traduzidos para
// português; o ticker de "atividade ao vivo" usa os títulos reais de
// lib/data.ts em vez dos nomes fictícios do protótipo original.

"use client";

import Link from "next/link";
import { GAMES } from "@/lib/data";
import { useReveal } from "@/lib/use-reveal";
import { FloatingSilhouettes } from "@/components/floating-silhouettes";
import { FeatureIcon, type FeatureIconKind } from "@/components/feature-icon";
import { MiniCard } from "@/components/mini-card";

const FEATURES: {
  icon: FeatureIconKind;
  title: string;
  desc: string;
  color: string;
}[] = [
  {
    icon: "GAMEPAD",
    title: "JOGOS CLÁSSICOS",
    desc: "Arkanoid, Tetris, Snake e muitos mais. Os melhores arcades de todos os tempos em um só lugar.",
    color: "cyan",
  },
  {
    icon: "FREE",
    title: "100% GRÁTIS",
    desc: "Sem assinaturas, sem cobranças escondidas. Todos os jogos disponíveis gratuitamente.",
    color: "yellow",
  },
  {
    icon: "TROPHY",
    title: "RANKING GLOBAL",
    desc: "Compita com jogadores do mundo todo. Suba no ranking e mostre quem é o melhor.",
    color: "magenta",
  },
  {
    icon: "ROCKET",
    title: "SEMPRE CRESCENDO",
    desc: "Adicionamos novos jogos constantemente. Volte sempre, sempre terá algo novo para jogar.",
    color: "green",
  },
];

const TICKER = [
  { p: "NEONFOX", g: "QUEDA", s: 184220, t: "há 2 min", c: "magenta" },
  { p: "PX_KAI", g: "COMILÃO", s: 96400, t: "há 5 min", c: "yellow" },
  { p: "Z3R0COOL", g: "INVASORES", s: 54190, t: "há 8 min", c: "green" },
  { p: "VAULT_07", g: "ROCHAS", s: 41200, t: "há 12 min", c: "cyan" },
  { p: "GLITCHA", g: "QUEBRA-BLOCOS", s: 28450, t: "há 18 min", c: "cyan" },
  { p: "ARKADYA", g: "COBRINHA", s: 7820, t: "há 24 min", c: "green" },
  { p: "CYBER_LU", g: "SAPINHO", s: 18900, t: "há 31 min", c: "yellow" },
];

const TOP_PLAYERS = [
  { r: 1, p: "NEONFOX", s: 312840 },
  { r: 2, p: "PX_KAI", s: 248110 },
  { r: 3, p: "M00NRYU", s: 196720 },
  { r: 4, p: "VAULT_07", s: 154300 },
  { r: 5, p: "GLITCHA", s: 138900 },
];

export default function Home() {
  useReveal();

  return (
    <div className="home fade-in">
      {/* HERO */}
      <section className="home-hero">
        <FloatingSilhouettes />
        <div className="home-hero-inner">
          <div className="hero-eyebrow pixel neon-yellow">
            ▸ INSIRA UMA MOEDA<span className="blink">_</span>
          </div>
          <h1 className="home-title">
            <span className="line-1">O ARCADE</span>
            <span className="line-2">CLÁSSICO ESTÁ</span>
            <span className="line-3">DE VOLTA</span>
          </h1>
          <p className="home-sub">
            Jogue os melhores clássicos direto no seu navegador.
            <br />
            Sem downloads. Sem custo. Só diversão.
          </p>
          <div className="home-ctas">
            <Link href="/biblioteca" className="btn xl pulse">
              ▶ EXPLORAR JOGOS
            </Link>
            <Link href="/login" className="btn xl magenta">
              ✦ CRIAR CONTA
            </Link>
          </div>
          <div className="hero-scroll" aria-hidden="true">
            <span>DESLIZE</span>
            <span className="arrow">▼</span>
          </div>
        </div>
      </section>

      {/* POR QUE */}
      <section className="home-section reveal">
        <div className="section-head">
          <div className="kicker pixel neon-magenta">// 01</div>
          <h2 className="section-title">POR QUE ARCADE VAULT?</h2>
          <div className="section-rule" />
        </div>
        <div className="feature-grid">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className={"feature-card " + f.color}
              style={{ transitionDelay: i * 80 + "ms" }}
            >
              <FeatureIcon kind={f.icon} />
              <div className="ft-title pixel">{f.title}</div>
              <div className="ft-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRÉVIA DE JOGOS */}
      <section className="home-section reveal">
        <div className="section-head">
          <div className="kicker pixel neon-cyan">// 02</div>
          <h2 className="section-title">JOGOS DISPONÍVEIS AGORA</h2>
          <div className="section-rule" />
        </div>
        <div className="mini-rail">
          {GAMES.slice(0, 6).map((g) => (
            <MiniCard key={g.id} game={g} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Link href="/biblioteca" className="btn lg">
            VER TODOS OS JOGOS →
          </Link>
        </div>
      </section>

      {/* ESTATÍSTICAS */}
      <section className="home-stats reveal">
        <div className="stats-inner">
          {[
            { n: "12+", u: "JOGOS", s: "E CONTANDO" },
            { n: "MILHARES", u: "DE PARTIDAS", s: "JOGADAS TODO DIA" },
            { n: "GLOBAL", u: "RANKING", s: "COMPITA COM O MUNDO" },
          ].map((st, i) => (
            <div key={i} className="stat-block" style={{ transitionDelay: i * 90 + "ms" }}>
              <div className="stat-n neon-yellow">{st.n}</div>
              <div className="stat-u pixel">{st.u}</div>
              <div className="stat-s">{st.s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ATIVIDADE AO VIVO */}
      <section className="home-section reveal">
        <div className="section-head">
          <div className="kicker pixel neon-yellow">// 03</div>
          <h2 className="section-title">ATIVIDADE AO VIVO</h2>
          <div className="section-rule" />
        </div>
        <div className="activity-grid">
          <div className="activity-card">
            <div className="ac-head">
              <div className="ac-title pixel">▸ ÚLTIMAS PONTUAÇÕES</div>
            </div>
            <div className="ticker">
              {TICKER.map((r, i) => (
                <div key={i} className="tick-row" style={{ animationDelay: i * 60 + "ms" }}>
                  <span className={"tk-p neon-" + r.c}>{r.p}</span>
                  <span className="tk-mid">▸ {r.g}</span>
                  <span className="tk-s">+{r.s.toLocaleString("pt-BR")}</span>
                  <span className="tk-t">{r.t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="activity-card">
            <div className="ac-head">
              <div className="ac-title pixel neon-magenta">▸ TOP JOGADORES · HOJE</div>
              <Link href="/salao-da-fama" className="lb-link">
                VER SALÃO →
              </Link>
            </div>
            <div className="top-list">
              {TOP_PLAYERS.map((r, i) => (
                <div
                  key={i}
                  className={
                    "top-row" + (i === 0 ? " top1" : i === 1 ? " top2" : i === 2 ? " top3" : "")
                  }
                >
                  <span className="tp-rk">#{String(r.r).padStart(2, "0")}</span>
                  <span className="tp-bar">
                    <span className="tp-fill" style={{ width: 100 - i * 16 + "%" }} />
                  </span>
                  <span className="tp-p">{r.p}</span>
                  <span className="tp-s">{r.s.toLocaleString("pt-BR")}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PREÇOS */}
      <section className="home-section reveal">
        <div className="section-head">
          <div className="kicker pixel neon-green">// 04</div>
          <h2 className="section-title">PREÇOS</h2>
          <div className="section-rule" />
        </div>
        <div className="pricing-grid">
          <div className="price-card">
            <div className="pc-label pixel">PLANO ÚNICO</div>
            <div className="pc-name pixel">JOGADOR VAULT</div>
            <div className="pc-amount">
              <span className="pc-amount-n">R$0</span>
              <span className="pc-amount-u">/ SEMPRE</span>
            </div>
            <div className="pc-tag">SEM PEGADINHAS · SEM LETRAS MIÚDAS</div>
            <ul className="pc-list">
              <li>✔ Acesso a todos os jogos</li>
              <li>✔ Ranking global e salão da fama</li>
              <li>✔ Sem anúncios entre partidas</li>
              <li>✔ Salva suas pontuações</li>
              <li>✔ Novos jogos todo mês</li>
              <li>✔ Funciona em qualquer navegador</li>
            </ul>
            <Link href="/login" className="btn xl pulse" style={{ width: "100%" }}>
              COMEÇAR GRÁTIS →
            </Link>
            <div className="pc-foot">Não pedimos cartão. Nunca vamos pedir.</div>
            <div className="pc-stamp pixel">
              FREE
              <br />
              PLAY
            </div>
          </div>

          <div className="pricing-faq">
            <div className="faq-item">
              <div className="faq-q pixel">É REALMENTE GRÁTIS?</div>
              <div className="faq-a">
                Sim. Arcade Vault é um projeto sem fins lucrativos feito por amor aos clássicos.
                Não existe versão &quot;premium&quot; escondida.
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-q pixel">PRECISO CRIAR CONTA?</div>
              <div className="faq-a">
                Não. Você pode jogar como convidado. Se quiser salvar sua pontuação e aparecer no
                ranking, cadastre-se em 10 segundos.
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-q pixel">COMO SOBREVIVEM SEM COBRAR?</div>
              <div className="faq-a">
                É um projeto comunitário. Se você gosta, compartilhe. Essa é toda a moeda que
                aceitamos.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="home-final reveal">
        <h2 className="final-title pixel">PRONTO PARA JOGAR?</h2>
        <Link href="/biblioteca" className="btn xl pulse final-cta">
          INSERIR MOEDA →
        </Link>
        <div className="final-tag">Grátis. Sem cadastro obrigatório. Comece em segundos.</div>
      </section>
    </div>
  );
}
