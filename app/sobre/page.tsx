// ===== app/sobre/page.tsx — Sobre + Contato =====
// Portado de references/home-about/about.jsx. O formulário de contato é
// só uma simulação visual (estilo terminal): não persiste nada e não faz
// nenhuma chamada de rede.

"use client";

import { useState } from "react";
import { useReveal } from "@/lib/use-reveal";
import { HighlightIcon, type HighlightIconKind } from "@/components/highlight-icon";

const HIGHLIGHTS: { icon: HighlightIconKind; text: string; color: string }[] = [
  { icon: "HEART", text: "FEITO COM ❤️ PARA JOGADORES", color: "magenta" },
  { icon: "BROWSER", text: "JOGOS EM HTML — RODAM EM QUALQUER NAVEGADOR", color: "cyan" },
  { icon: "PLANT", text: "PROJETO EM CRESCIMENTO CONSTANTE", color: "green" },
];

export default function SobrePage() {
  useReveal();

  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [sent, setSent] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.msg.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    setSent(form.name.trim());
  };

  return (
    <div className="about fade-in">
      {/* SOBRE */}
      <section className="about-hero">
        <div className="kicker pixel neon-yellow">▸ SOBRE</div>
        <h1 className="about-title">SOBRE O ARCADE VAULT</h1>
        <p className="about-mission">
          O ARCADE VAULT nasceu do amor pelos videogames clássicos. Nossa missão é preservar e
          celebrar os arcades que definiram uma geração, tornando-os acessíveis para todos, em
          qualquer lugar e sem custo.
        </p>

        <div className="highlight-row">
          {HIGHLIGHTS.map((h, i) => (
            <div key={i} className={"highlight " + h.color} style={{ transitionDelay: i * 80 + "ms" }}>
              <HighlightIcon kind={h.icon} />
              <div className="hl-text pixel">{h.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* divisor decorativo */}
      <div className="about-divider reveal" aria-hidden="true">
        <div className="div-bar" />
        <div className="div-pixels">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} style={{ animationDelay: i * 80 + "ms" }} />
          ))}
        </div>
        <div className="div-bar" />
      </div>

      {/* CONTATO */}
      <section className="about-contact reveal">
        <div className="contact-grid">
          <div className="contact-intro">
            <div className="kicker pixel neon-cyan">▸ CONTATO</div>
            <h2 className="contact-title">FALE CONOSCO</h2>
            <p className="contact-sub">
              Tem alguma sugestão, quer propor um jogo, ou só quer dar um alô? Escreva pra gente.
            </p>
            <div className="contact-tips">
              <div className="tip">
                <span className="tip-led" />
                RESPOSTA EM 24-48H
              </div>
              <div className="tip">
                <span className="tip-led y" />
                SUGESTÕES SÃO BEM-VINDAS
              </div>
              <div className="tip">
                <span className="tip-led m" />
                SEM SPAM, JAMAIS
              </div>
            </div>
          </div>

          <form className={"contact-form" + (shake ? " shake" : "")} onSubmit={onSubmit}>
            {!sent ? (
              <>
                <div className="field">
                  <label>NOME</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="px_kai"
                  />
                </div>
                <div className="field">
                  <label>E-MAIL</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jogador@vault.gg"
                  />
                </div>
                <div className="field">
                  <label>MENSAGEM</label>
                  <textarea
                    rows={5}
                    value={form.msg}
                    onChange={(e) => setForm({ ...form, msg: e.target.value })}
                    placeholder="Conte pra gente o que você tem em mente…"
                  />
                </div>
                <button className="btn xl press" type="submit" style={{ width: "100%" }}>
                  ▶ ENVIAR MENSAGEM
                </button>
              </>
            ) : (
              <div className="terminal-success">
                <div className="term-bar">
                  <span className="dot r" />
                  <span className="dot y" />
                  <span className="dot g" />
                  <span className="term-title">VAULT-OS // TERMINAL</span>
                </div>
                <div className="term-body">
                  <div className="line">
                    <span className="prompt">vault@arcade:~$</span> ./send_message --to=team
                  </div>
                  <div className="line dim">[OK] Conectando ao servidor…</div>
                  <div className="line dim">[OK] Validando conteúdo…</div>
                  <div className="line dim">[OK] Transmitindo pacote…</div>
                  <div className="line success">
                    &gt; MENSAGEM RECEBIDA. VAMOS TE RESPONDER EM BREVE, {sent.toUpperCase()}.
                    <span className="caret">_</span>
                  </div>
                  <div style={{ marginTop: 18 }}>
                    <button
                      className="btn ghost"
                      type="button"
                      onClick={() => {
                        setSent(null);
                        setForm({ name: "", email: "", msg: "" });
                      }}
                    >
                      ENVIAR OUTRA MENSAGEM
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
