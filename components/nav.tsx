// ===== components/nav.tsx — barra de navegação =====
// Portado de references/templates/nav.jsx. O roteamento por hash foi
// trocado por next/link + usePathname para refletir a rota ativa.

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/lib/session";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { user, signOut } = useSession();

  const isHome = pathname === "/";
  const isBiblioteca = pathname === "/biblioteca" || pathname.startsWith("/jogos");
  const isSalao = pathname === "/salao-da-fama";
  const isSobre = pathname === "/sobre";
  const isLogin = pathname === "/login";

  const close = () => setOpen(false);

  return (
    <>
      <nav className="av-nav">
        <Link href="/" className="logo" onClick={close}>
          <div className="logo-mark" />
          <div className="logo-text neon-cyan">
            ARCADE <span className="neon-magenta">VAULT</span>
          </div>
        </Link>
        <div className="links">
          <Link href="/" className={isHome ? "active" : ""}>
            Início
          </Link>
          <Link href="/biblioteca" className={isBiblioteca ? "active" : ""}>
            Biblioteca
          </Link>
          <Link href="/salao-da-fama" className={isSalao ? "active" : ""}>
            Salão da Fama
          </Link>
          <Link href="/sobre" className={isSobre ? "active" : ""}>
            Sobre
          </Link>
        </div>
        <div className="spacer" />
        <div className="coin-counter">
          <span className="coin" />
          <span>CRÉDITOS · 03</span>
        </div>
        {user ? (
          <button className="btn ghost auth-btn" onClick={signOut}>
            {user.name} ▾
          </button>
        ) : (
          <Link href="/login" className="btn auth-btn">
            Entrar
          </Link>
        )}
        <button
          className="btn ghost hamburger"
          onClick={() => setOpen(true)}
          aria-label="Menu"
        >
          ≡
        </button>
      </nav>

      <div
        className={"av-mobile-backdrop" + (open ? " open" : "")}
        onClick={close}
      />
      <aside className={"av-mobile-panel" + (open ? " open" : "")}>
        <div className="pixel neon-cyan" style={{ fontSize: 11, marginBottom: 16 }}>
          MENU
        </div>
        <Link href="/" className={isHome ? "active" : ""} onClick={close}>
          Início
        </Link>
        <Link href="/biblioteca" className={isBiblioteca ? "active" : ""} onClick={close}>
          Biblioteca
        </Link>
        <Link href="/salao-da-fama" className={isSalao ? "active" : ""} onClick={close}>
          Salão da Fama
        </Link>
        <Link href="/sobre" className={isSobre ? "active" : ""} onClick={close}>
          Sobre
        </Link>
        <Link href="/login" className={isLogin ? "active" : ""} onClick={close}>
          {user ? "Conta" : "Entrar"}
        </Link>
        <div style={{ flex: 1 }} />
        <div
          className="pixel"
          style={{ fontSize: 9, color: "var(--ink-faint)", letterSpacing: "0.16em" }}
        >
          CRÉDITOS · 03
        </div>
      </aside>
    </>
  );
}
