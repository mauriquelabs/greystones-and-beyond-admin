import { redirect } from "next/navigation";

import { LoginForm } from "@/app/login/LoginForm";
import { getCurrentUser } from "@/lib/auth";

import styles from "./page.module.css";

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect("/events");

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Greystones & Beyond</p>
        <h1>Operator sign in</h1>
        <p className={styles.lede}>
          Publish events, review enquiries, and export contacts for The Wellness
          Hub.
        </p>
        <LoginForm />
      </section>
    </main>
  );
}
