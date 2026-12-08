import { redirect } from "next/navigation";

import { LoginForm } from "@/app/login/LoginForm";
import { getCurrentUser } from "@/lib/auth";
import { safeNextPath } from "@/lib/safe-next-path";

import styles from "./page.module.css";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const user = await getCurrentUser();
  if (user) redirect(next);

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Greystones & Beyond</p>
        <h1>Operator sign in</h1>
        <p className={styles.lede}>
          Publish events, review enquiries, and export contacts for The Wellness
          Hub.
        </p>
        <LoginForm next={next} />
      </section>
    </main>
  );
}
