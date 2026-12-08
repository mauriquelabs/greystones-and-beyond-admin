"use client";

import Link from "next/link";
import { useEffect, useId, useState, type ReactNode } from "react";

import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { canManageAccounts } from "@/lib/roles";
import type { User } from "@/lib/types";

import styles from "./OperatorShell.module.css";

const BASE_NAV = [
  { href: "/events", label: "Events" },
  { href: "/venues", label: "Venues" },
  { href: "/enquiries", label: "Enquiries" },
  { href: "/exports", label: "Exports" },
  { href: "/listings", label: "Listings", stub: true },
  { href: "/magazine", label: "Magazine", stub: true },
  { href: "/plans", label: "Plans", stub: true },
] as const;

export function OperatorShell({
  user,
  title,
  actions,
  pathname,
  children,
}: {
  user: User;
  title: string;
  actions?: ReactNode;
  pathname: string;
  children: ReactNode;
}) {
  const navId = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPathname, setMenuPathname] = useState(pathname);
  const nav = canManageAccounts(user.roles)
    ? [...BASE_NAV, { href: "/operators", label: "Operators" }]
    : [...BASE_NAV];

  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className={styles.shell} data-menu-open={menuOpen}>
      <button
        type="button"
        className={styles.backdrop}
        aria-label="Dismiss menu"
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
      />

      <aside className={styles.sidebar} id={navId}>
        <div className={styles.sidebarTop}>
          <div className={styles.brand}>
            <span className={styles.brandEyebrow}>Operator</span>
            <div className={styles.brandName}>Greystones & Beyond</div>
          </div>
          <button
            type="button"
            className={styles.closeMenu}
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav className={styles.nav} aria-label="Operator">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.label}</span>
                {"stub" in item && item.stub ? (
                  <span className={styles.navHint}>Soon</span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userMeta}>
            <strong>{user.name ?? user.email}</strong>
            <span>{user.roles.join(" · ")}</span>
          </div>
          <form action={logoutAction}>
            <Button type="submit" variant="secondary" block>
              Sign out
            </Button>
          </form>
        </div>
      </aside>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.topbarStart}>
            <button
              type="button"
              className={styles.menuToggle}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls={navId}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className={styles.menuToggleBars} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
            <h1 className={styles.topbarTitle}>{title}</h1>
          </div>
          {actions ? <div className={styles.topbarActions}>{actions}</div> : null}
        </header>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
