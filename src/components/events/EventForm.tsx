"use client";

import { useActionState } from "react";

import type { ActionState } from "@/app/actions/events";
import { Button } from "@/components/ui/Button";
import formStyles from "@/components/ui/Form.module.css";
import { toDatetimeLocalValue } from "@/lib/format";
import type { Event, Venue } from "@/lib/types";

export function EventForm({
  action,
  event,
  venues,
  submitLabel,
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  event?: Event;
  venues: Venue[];
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className={formStyles.stack}>
      {state.error ? <p className={formStyles.error}>{state.error}</p> : null}
      {state.success ? (
        <p className={formStyles.success}>{state.success}</p>
      ) : null}

      <div className={formStyles.field}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          required
          defaultValue={event?.title ?? ""}
        />
      </div>

      <div className={formStyles.field}>
        <label htmlFor="slug">Slug (optional)</label>
        <input id="slug" name="slug" defaultValue={event?.slug ?? ""} />
      </div>

      <div className={formStyles.field}>
        <label htmlFor="summary">Summary</label>
        <textarea
          id="summary"
          name="summary"
          required
          defaultValue={event?.summary ?? ""}
        />
      </div>

      <div className={formStyles.field}>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          required
          defaultValue={event?.description ?? ""}
        />
      </div>

      <div className={formStyles.field}>
        <label htmlFor="kind">Kind</label>
        <select id="kind" name="kind" defaultValue={event?.kind ?? "free_rsvp"}>
          <option value="free_rsvp">Free RSVP</option>
          <option value="paid_ticket">Paid ticket</option>
          <option value="members_offer">Members offer</option>
        </select>
      </div>

      <div className={formStyles.field}>
        <label htmlFor="starts_at">Starts (Europe/Dublin)</label>
        <input
          id="starts_at"
          name="starts_at"
          type="datetime-local"
          required
          defaultValue={toDatetimeLocalValue(event?.starts_at)}
        />
      </div>

      <div className={formStyles.field}>
        <label htmlFor="ends_at">Ends (Europe/Dublin)</label>
        <input
          id="ends_at"
          name="ends_at"
          type="datetime-local"
          defaultValue={toDatetimeLocalValue(event?.ends_at)}
        />
      </div>

      <div className={formStyles.field}>
        <label htmlFor="venue_id">Venue</label>
        <select
          id="venue_id"
          name="venue_id"
          defaultValue={event?.venue_id ?? ""}
        >
          <option value="">No venue / TBA</option>
          {venues.map((venue) => (
            <option key={venue.id} value={venue.id}>
              {venue.name} · {venue.locality}
            </option>
          ))}
        </select>
      </div>

      <div className={formStyles.field}>
        <label htmlFor="capacity">Capacity (optional)</label>
        <input
          id="capacity"
          name="capacity"
          type="number"
          min={0}
          defaultValue={event?.capacity ?? ""}
        />
      </div>

      <label className={formStyles.checkboxRow}>
        <input
          type="checkbox"
          name="membership_offer"
          defaultChecked={event?.membership_offer ?? false}
        />
        <span>Show membership offer badge</span>
      </label>

      <div className={formStyles.actions}>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
