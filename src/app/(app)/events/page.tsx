import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { listEvents } from "@/lib/api/admin";
import { formatApiError } from "@/lib/api/client";
import { requireOperator } from "@/lib/auth";
import { formatDublinDateTime } from "@/lib/format";

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ cursor?: string }>;
}) {
  const { user, token } = await requireOperator();
  const params = await searchParams;
  const result = await listEvents(token, params.cursor);

  return (
    <OperatorShell
      user={user}
      title="Events"
      pathname="/events"
      actions={<Button href="/events/new">New event</Button>}
    >
      <section className={pageStyles.panel}>
        <div className={pageStyles.panelHeader}>
          <div>
            <h2>Publishing queue</h2>
            <p className={pageStyles.lede}>
              Draft, publish, and review registrations for Greystones & Beyond
              events.
            </p>
          </div>
        </div>

        {!result.ok ? (
          <p className={pageStyles.empty}>{formatApiError(result)}</p>
        ) : result.data.data.length === 0 ? (
          <p className={pageStyles.empty}>No events yet. Create the first one.</p>
        ) : (
          <div className={pageStyles.tableWrap}>
            <table className={pageStyles.table}>
              <thead>
                <tr>
                  <th>Event</th>
                  <th>When</th>
                  <th>Kind</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {result.data.data.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <Link href={`/events/${event.id}`}>{event.title}</Link>
                      <div>{event.venue?.name ?? "Venue TBA"}</div>
                    </td>
                    <td>{formatDublinDateTime(event.starts_at)}</td>
                    <td>{event.kind}</td>
                    <td>
                      <StatusBadge status={event.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {result.ok && result.data.meta.has_more && result.data.meta.next_cursor ? (
          <Button
            href={`/events?cursor=${encodeURIComponent(result.data.meta.next_cursor)}`}
            variant="secondary"
          >
            Load more
          </Button>
        ) : null}
      </section>
    </OperatorShell>
  );
}
