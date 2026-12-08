import {
  createTicketAction,
  deleteTicketAction,
  updateEventAction,
} from "@/app/actions/events";
import { EventForm } from "@/components/events/EventForm";
import { PublishControls } from "@/components/events/PublishControls";
import { TicketForm } from "@/components/events/TicketForm";
import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { Button } from "@/components/ui/Button";
import { ConfirmForm } from "@/components/ui/ConfirmForm";
import { StatusBadge } from "@/components/ui/StatusBadge";
import formStyles from "@/components/ui/Form.module.css";
import {
  getEvent,
  listRegistrations,
  listVenues,
} from "@/lib/api/admin";
import { formatApiError } from "@/lib/api/client";
import { requireOperator } from "@/lib/auth";
import { formatDublinDateTime, formatEuro } from "@/lib/format";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { user, token } = await requireOperator();
  const [eventResult, venuesResult, registrationsResult] = await Promise.all([
    getEvent(token, id),
    listVenues(token),
    listRegistrations(token, id),
  ]);

  if (!eventResult.ok) {
    return (
      <OperatorShell user={user} title="Event" pathname="/events">
        <section className={pageStyles.panel}>
          <p className={pageStyles.empty}>{formatApiError(eventResult)}</p>
          <Button href="/events" variant="secondary">
            Back to events
          </Button>
        </section>
      </OperatorShell>
    );
  }

  const event = eventResult.data;
  const venues = venuesResult.ok ? venuesResult.data.data : [];
  const boundUpdate = updateEventAction.bind(null, event.id);
  const boundCreateTicket = createTicketAction.bind(null, event.id);

  return (
    <OperatorShell user={user} title={event.title} pathname="/events">
      <div className={pageStyles.gridTwo}>
        <section className={pageStyles.panel}>
          <div className={pageStyles.panelHeader}>
            <div>
              <h2>Details</h2>
              <p className={pageStyles.lede}>
                {formatDublinDateTime(event.starts_at)} ·{" "}
                <StatusBadge status={event.status} />
              </p>
            </div>
          </div>
          <EventForm
            action={boundUpdate}
            event={event}
            venues={venues}
            submitLabel="Save changes"
          />
          <PublishControls eventId={event.id} status={event.status} />
        </section>

        <div className={pageStyles.gridTwo} style={{ gridTemplateColumns: "1fr" }}>
          <section className={pageStyles.panel}>
            <div className={pageStyles.panelHeader}>
              <div>
                <h2>Ticket types</h2>
                <p className={pageStyles.lede}>
                  Required for paid ticket events. Amounts are stored as integer
                  cents.
                </p>
              </div>
            </div>
            {event.ticket_types.length === 0 ? (
              <p className={pageStyles.empty}>No ticket types yet.</p>
            ) : (
              <div className={pageStyles.tableWrap}>
                <table className={pageStyles.table}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Remaining</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {event.ticket_types.map((ticket) => (
                      <tr key={ticket.id}>
                        <td>{ticket.name}</td>
                        <td>{formatEuro(ticket.price_cents, ticket.currency)}</td>
                        <td>
                          {ticket.spots_remaining ?? ticket.quantity_total ?? "∞"}
                        </td>
                        <td>
                          <ConfirmForm
                            message={`Remove ticket type “${ticket.name}”?`}
                            action={async () => {
                              "use server";
                              await deleteTicketAction(event.id, ticket.id);
                            }}
                          >
                            <Button type="submit" variant="ghost">
                              Remove
                            </Button>
                          </ConfirmForm>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <TicketForm action={boundCreateTicket} />
          </section>

          <section className={pageStyles.panel}>
            <div className={pageStyles.panelHeader}>
              <div>
                <h2>Registrations</h2>
                <p className={pageStyles.lede}>
                  Guests who registered through the public site or app.
                </p>
              </div>
            </div>
            {!registrationsResult.ok ? (
              <p className={pageStyles.empty}>
                {formatApiError(registrationsResult)}
              </p>
            ) : registrationsResult.data.length === 0 ? (
              <p className={pageStyles.empty}>No registrations yet.</p>
            ) : (
              <div className={pageStyles.tableWrap}>
                <table className={pageStyles.table}>
                  <thead>
                    <tr>
                      <th>Guest</th>
                      <th>Status</th>
                      <th>Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrationsResult.data.map((registration) => (
                      <tr key={registration.id}>
                        <td>
                          <div>{registration.name}</div>
                          <div>{registration.email}</div>
                        </td>
                        <td>
                          <StatusBadge status={registration.status} />
                        </td>
                        <td>{registration.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p className={formStyles.hint}>
              Spots remaining: {event.spots_remaining ?? "unlimited"}
            </p>
          </section>
        </div>
      </div>
    </OperatorShell>
  );
}
