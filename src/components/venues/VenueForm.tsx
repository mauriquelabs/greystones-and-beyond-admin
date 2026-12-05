"use client";

import { useActionState } from "react";

import type { ActionState } from "@/app/actions/events";
import { Button } from "@/components/ui/Button";
import formStyles from "@/components/ui/Form.module.css";

export function VenueForm({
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
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required />
      </div>
      <div className={formStyles.field}>
        <label htmlFor="locality">Locality</label>
        <input id="locality" name="locality" required defaultValue="Greystones" />
      </div>
      <div className={formStyles.field}>
        <label htmlFor="address">Address</label>
        <input id="address" name="address" />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Add venue"}
      </Button>
    </form>
  );
}
