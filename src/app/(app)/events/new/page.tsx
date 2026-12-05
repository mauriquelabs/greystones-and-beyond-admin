import { createEventAction } from "@/app/actions/events";
import { EventForm } from "@/components/events/EventForm";
import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { listVenues } from "@/lib/api/admin";
import { formatApiError } from "@/lib/api/client";
import { requireOperator } from "@/lib/auth";

export default async function NewEventPage() {
  const { user, token } = await requireOperator();
  const venuesResult = await listVenues(token);
  const venues = venuesResult.ok ? venuesResult.data.data : [];

  return (
    <OperatorShell user={user} title="New event" pathname="/events">
      <section className={pageStyles.panel}>
        <div className={pageStyles.panelHeader}>
          <div>
            <h2>Create event</h2>
            <p className={pageStyles.lede}>
              Times are captured in Europe/Dublin and stored as UTC on the API.
            </p>
          </div>
        </div>
        {!venuesResult.ok ? (
          <p className={pageStyles.empty}>{formatApiError(venuesResult)}</p>
        ) : null}
        <EventForm
          action={createEventAction}
          venues={venues}
          submitLabel="Create event"
        />
      </section>
    </OperatorShell>
  );
}
