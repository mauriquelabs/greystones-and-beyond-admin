import { notFound } from "next/navigation";

import { OperatorShell } from "@/components/shell/OperatorShell";
import pageStyles from "@/components/shell/Page.module.css";
import { Button } from "@/components/ui/Button";
import type { User } from "@/lib/types";

const previewUser: User = {
  id: "preview",
  email: "ops@example.com",
  name: "Ops Preview",
  phone: null,
  roles: ["admin", "operator"],
  locale: "en-IE",
  marketing_opt_in: false,
  email_verified_at: null,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

export default function DevShellPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <OperatorShell
      user={previewUser}
      title="Events"
      pathname="/events"
      actions={<Button href="/events/new">New event</Button>}
    >
      <section className={pageStyles.panel}>
        <div className={pageStyles.panelHeader}>
          <div>
            <h2>Publishing queue</h2>
            <p className={pageStyles.lede}>
              Mobile preview of the operator shell, tables, and actions.
            </p>
          </div>
        </div>
        <div className={pageStyles.tableWrap}>
          <table className={pageStyles.table}>
            <thead>
              <tr>
                <th>Event</th>
                <th>Starts</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Coastal yoga morning</td>
                <td>Sat 12 Apr · 09:00</td>
                <td>Published</td>
              </tr>
              <tr>
                <td>Members supper club</td>
                <td>Fri 18 Apr · 19:30</td>
                <td>Draft</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </OperatorShell>
  );
}
