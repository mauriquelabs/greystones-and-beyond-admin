"use client";

import { useActionState } from "react";

import type { ActionState } from "@/app/actions/events";
import { Button } from "@/components/ui/Button";
import formStyles from "@/components/ui/Form.module.css";

export function TicketForm({
  action,
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className={formStyles.stack}>
      {state.error ? <p className={formStyles.error}>{state.error}</p> : null}
      {state.success ? (
        <p className={formStyles.success}>{state.success}</p>
      ) : null}
      <div className={formStyles.field}>
        <label htmlFor="ticket-name">Ticket name</label>
        <input id="ticket-name" name="name" required placeholder="General" />
      </div>
      <div className={formStyles.field}>
        <label htmlFor="price_euros">Price (EUR)</label>
        <input
          id="price_euros"
          name="price_euros"
          type="number"
          min={0}
          step="0.01"
          required
          defaultValue="0"
        />
      </div>
      <div className={formStyles.field}>
        <label htmlFor="quantity_total">Quantity (optional)</label>
        <input id="quantity_total" name="quantity_total" type="number" min={0} />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Adding…" : "Add ticket type"}
      </Button>
    </form>
  );
}
