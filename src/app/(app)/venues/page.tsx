import { createVenueAction, deleteVenueAction } from "@/app/actions/events";
import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { Button } from "@/components/ui/Button";
import { ConfirmForm } from "@/components/ui/ConfirmForm";
import { VenueForm } from "@/components/venues/VenueForm";
import { listVenues } from "@/lib/api/admin";
import { formatApiError } from "@/lib/api/client";
import { requireOperator } from "@/lib/auth";

export default async function VenuesPage() {
  const { user, token } = await requireOperator();
  const result = await listVenues(token);

  return (
    <OperatorShell user={user} title="Venues" pathname="/venues">
      <div className={pageStyles.gridTwo}>
        <section className={pageStyles.panel}>
          <div className={pageStyles.panelHeader}>
            <div>
              <h2>Venue list</h2>
              <p className={pageStyles.lede}>
                Reusable locations for events across Greystones and nearby.
              </p>
            </div>
          </div>
          {!result.ok ? (
            <p className={pageStyles.empty}>{formatApiError(result)}</p>
          ) : result.data.data.length === 0 ? (
            <p className={pageStyles.empty}>No venues yet.</p>
          ) : (
            <div className={pageStyles.tableWrap}>
              <table className={pageStyles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Locality</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {result.data.data.map((venue) => (
                    <tr key={venue.id}>
                      <td>
                        <div>{venue.name}</div>
                        <div>{venue.address ?? "—"}</div>
                      </td>
                      <td>{venue.locality}</td>
                      <td>
                        <ConfirmForm
                          message={`Delete venue “${venue.name}”? Events using it may lose their location.`}
                          action={async () => {
                            "use server";
                            await deleteVenueAction(venue.id);
                          }}
                        >
                          <Button type="submit" variant="ghost">
                            Delete
                          </Button>
                        </ConfirmForm>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className={pageStyles.panel}>
          <div className={pageStyles.panelHeader}>
            <div>
              <h2>Add venue</h2>
            </div>
          </div>
          <VenueForm action={createVenueAction} />
        </section>
      </div>
    </OperatorShell>
  );
}
