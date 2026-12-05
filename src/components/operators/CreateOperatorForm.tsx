"use client";

import { useActionState } from "react";

import {
  createOperatorAction,
  type OperatorActionState,
} from "@/app/actions/operators";
import { Button } from "@/components/ui/Button";
import formStyles from "@/components/ui/Form.module.css";

export function CreateOperatorForm() {
  const [state, formAction, pending] = useActionState(
    createOperatorAction,
    {} as OperatorActionState,
  );

  return (
    <form action={formAction} className={formStyles.stack}>
      {state.error ? <p className={formStyles.error}>{state.error}</p> : null}
      {state.success ? (
        <p className={formStyles.success}>{state.success}</p>
      ) : null}

      <div className={formStyles.field}>
        <label htmlFor="name">Name (optional)</label>
        <input id="name" name="name" autoComplete="name" maxLength={120} />
      </div>

      <div className={formStyles.field}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="off"
          required
        />
      </div>

      <div className={formStyles.field}>
        <label htmlFor="password">Temporary password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
        />
        <p className={formStyles.hint}>
          Share this password out of band. The API only creates the{" "}
          <code>operator</code> role from this form.
        </p>
      </div>

      <div className={formStyles.actions}>
        <Button type="submit" disabled={pending}>
          {pending ? "Creating…" : "Create operator"}
        </Button>
      </div>
    </form>
  );
}
