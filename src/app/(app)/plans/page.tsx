import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { requireOperator } from "@/lib/auth";

export default async function PlansStubPage() {
  const { user } = await requireOperator();
  return (
    <OperatorShell user={user} title="Plans" pathname="/plans">
      <section className={pageStyles.panel}>
        <h2>Coming next</h2>
        <p className={pageStyles.lede}>
          Membership plan catalogue editing will land here later via
          `/v1/admin/plans`.
        </p>
      </section>
    </OperatorShell>
  );
}
