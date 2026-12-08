import { titleCase } from "@/lib/format";

import styles from "./StatusBadge.module.css";

const KNOWN = new Set([
  "draft",
  "published",
  "archived",
  "new",
  "closed",
  "confirmed",
  "pending_payment",
  "waitlisted",
  "cancelled",
]);

export function StatusBadge({ status }: { status: string }) {
  const key = KNOWN.has(status) ? status : "draft";
  return (
    <span className={`${styles.badge} ${styles[key as keyof typeof styles]}`}>
      {titleCase(status)}
    </span>
  );
}
