import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { Button } from "@/components/ui/Button";
import { requireOperator } from "@/lib/auth";

export default async function ExportsPage() {
  const { user } = await requireOperator();

  return (
    <OperatorShell user={user} title="Exports" pathname="/exports">
      <section className={pageStyles.panel}>
        <div className={pageStyles.panelHeader}>
          <div>
            <h2>Contact export</h2>
            <p className={pageStyles.lede}>
              Download marketing-opted contacts for GDPR-aware outreach. The
              API omits unsubscribed newsletter addresses and opted-out users.
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Button href="/api/exports/contacts?format=csv">Download CSV</Button>
          <Button href="/api/exports/contacts?format=json" variant="secondary">
            Download JSON
          </Button>
        </div>
      </section>
    </OperatorShell>
  );
}
