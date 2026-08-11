// ===== app/login/page.tsx — Autenticação (mock) =====
// Portado de references/templates/auth.jsx (Auth). Login/cadastro são só
// mock local via localStorage — sem backend, sem validação real.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/session";

export default function LoginPage() {
  const router = useRouter();
  const { login, signOut } = useSession();
  const [tab, setTab] = useState<"in" | "up">("in");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ name: (user || "PLAYER1").toUpperCase().slice(0, 10) });
    router.push("/biblioteca");
  };

  const playAsGuest = () => {
    signOut();
    router.push("/biblioteca");
  };

  return (
    <div className="av-auth-wrap fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <div className="mark" />
          <h2 className="neon-cyan">ARCADE VAULT</h2>
          <div
            className="mono"
            style={{ fontSize: 11, color: "var(--ink-faint)", letterSpacing: "0.16em", marginTop: 6 }}
          >
            ACESSO AO SISTEMA · v2.6
          </div>
        </div>

        <div className="auth-tabs">
          <button className={tab === "in" ? "on" : ""} onClick={() => setTab("in")}>
            ENTRAR
          </button>
          <button className={tab === "up" ? "on" : ""} onClick={() => setTab("up")}>
            CRIAR CONTA
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="field">
            <label>Usuário</label>
            <input value={user} onChange={(e) => setUser(e.target.value)} placeholder="px_kai" />
          </div>
          {tab === "up" && (
            <div className="field slide-in">
              <label>E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jogador@vault.gg"
              />
            </div>
          )}
          <div className="field">
            <label>Senha</label>
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="••••••••" />
          </div>

          <button className="btn lg" type="submit" style={{ width: "100%", marginTop: 8 }}>
            {tab === "in" ? "ENTRAR NO VAULT" : "CRIAR E JOGAR"}
          </button>
        </form>

        <button className="btn ghost" style={{ width: "100%", marginTop: 10 }} onClick={playAsGuest}>
          JOGAR COMO CONVIDADO
        </button>

        <div className="auth-divider">OU CONTINUE COM</div>
        <div className="social">
          <button className="btn ghost" type="button">
            ◆ GOOGLE
          </button>
          <button className="btn ghost" type="button">
            ▣ GITHUB
          </button>
        </div>

        <div style={{ marginTop: 18, textAlign: "center", fontSize: 11, color: "var(--ink-faint)", letterSpacing: "0.1em" }}>
          AO ENTRAR VOCÊ ACEITA OS TERMOS DO SALÃO ARCADE
        </div>
      </div>
    </div>
  );
}
