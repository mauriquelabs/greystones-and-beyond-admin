import { CreateOperatorForm } from "@/components/operators/CreateOperatorForm";
import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { requireAdmin } from "@/lib/auth";

export default async function OperatorsPage() {
  const { user } = await requireAdmin();

  return (
    <OperatorShell user={user} title="Operators" pathname="/operators">
      <section className={pageStyles.panel}>
        <div className={pageStyles.panelHeader}>
          <div>
            <h2>Create operator</h2>
            <p className={pageStyles.lede}>
              Admins can create publishing accounts. This cannot create another
              admin — bootstrap the first admin with the API seed script.
            </p>
          </div>
        </div>
        <CreateOperatorForm />
      </section>
    </OperatorShell>
  );
}
