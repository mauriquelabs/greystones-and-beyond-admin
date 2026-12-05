import Link from "next/link";
import type { ReactNode } from "react";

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
  const nav = canManageAccounts(user.roles)
    ? [...BASE_NAV, { href: "/operators", label: "Operators" }]
    : [...BASE_NAV];

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.brandEyebrow}>Operator</span>
          <div className={styles.brandName}>Greystones & Beyond</div>
        </div>
        <nav className={styles.nav} aria-label="Operator">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} data-active={active}>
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
          <h1 className={styles.topbarTitle}>{title}</h1>
          {actions}
        </header>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
