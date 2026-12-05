import { EnquiryStatusButton } from "@/components/enquiries/EnquiryStatusButton";
import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { listEnquiries } from "@/lib/api/admin";
import { formatApiError } from "@/lib/api/client";
import { requireOperator } from "@/lib/auth";
import { formatDublinDateTime } from "@/lib/format";

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ cursor?: string }>;
}) {
  const { user, token } = await requireOperator();
  const params = await searchParams;
  const result = await listEnquiries(token, params.cursor);

  return (
    <OperatorShell user={user} title="Enquiries" pathname="/enquiries">
      <section className={pageStyles.panel}>
        <div className={pageStyles.panelHeader}>
          <div>
            <h2>Contact inbox</h2>
            <p className={pageStyles.lede}>
              Messages submitted through the public contact form.
            </p>
          </div>
        </div>

        {!result.ok ? (
          <p className={pageStyles.empty}>{formatApiError(result)}</p>
        ) : result.data.data.length === 0 ? (
          <p className={pageStyles.empty}>No enquiries yet.</p>
        ) : (
          <div className={pageStyles.tableWrap}>
            <table className={pageStyles.table}>
              <thead>
                <tr>
                  <th>From</th>
                  <th>Topic</th>
                  <th>Received</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {result.data.data.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td>
                      <div>{enquiry.name}</div>
                      <div>{enquiry.email}</div>
                      <div>{enquiry.body}</div>
                    </td>
                    <td>{enquiry.topic}</td>
                    <td>{formatDublinDateTime(enquiry.created_at)}</td>
                    <td>
                      <StatusBadge status={enquiry.status} />
                    </td>
                    <td>
                      <EnquiryStatusButton
                        enquiryId={enquiry.id}
                        status={enquiry.status}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {result.ok && result.data.meta.has_more && result.data.meta.next_cursor ? (
          <Button
            href={`/enquiries?cursor=${encodeURIComponent(result.data.meta.next_cursor)}`}
            variant="secondary"
          >
            Load more
          </Button>
        ) : null}
      </section>
    </OperatorShell>
  );
}
