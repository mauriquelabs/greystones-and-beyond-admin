import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { requireOperator } from "@/lib/auth";

export default async function MagazineStubPage() {
  const { user } = await requireOperator();
  return (
    <OperatorShell user={user} title="Magazine" pathname="/magazine">
      <section className={pageStyles.panel}>
        <h2>Coming next</h2>
        <p className={pageStyles.lede}>
          Magazine article publishing will land here next. Backend support is
          already available at `/v1/admin/articles`.
        </p>
      </section>
    </OperatorShell>
  );
}
