import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { requireOperator } from "@/lib/auth";

export default async function ListingsStubPage() {
  const { user } = await requireOperator();
  return (
    <OperatorShell user={user} title="Listings" pathname="/listings">
      <section className={pageStyles.panel}>
        <h2>Coming next</h2>
        <p className={pageStyles.lede}>
          Directory listing publish workflows will land here in a later slice.
          The API routes already exist under `/v1/admin/listings`.
        </p>
      </section>
    </OperatorShell>
  );
}
