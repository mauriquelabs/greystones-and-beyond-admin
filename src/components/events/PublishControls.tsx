"use client";

import { useState, useTransition } from "react";

import {
  deleteEventAction,
  publishEventAction,
  unpublishEventAction,
  type ActionState,
} from "@/app/actions/events";
import { Button } from "@/components/ui/Button";
import formStyles from "@/components/ui/Form.module.css";

export function PublishControls({
  eventId,
  status,
}: {
  eventId: string;
  status: string;
}) {
  const [state, setState] = useState<ActionState>({});
  const [pending, startTransition] = useTransition();

  function run(action: () => Promise<ActionState>) {
    startTransition(async () => {
      const result = await action();
      setState(result);
    });
  }

  return (
    <div className={formStyles.stack}>
      {state.error ? <p className={formStyles.error}>{state.error}</p> : null}
      {state.success ? (
        <p className={formStyles.success}>{state.success}</p>
      ) : null}
      <div className={formStyles.actions}>
        {status === "published" ? (
          <Button
            type="button"
            variant="secondary"
            disabled={pending}
            onClick={() => run(() => unpublishEventAction(eventId))}
          >
            Unpublish
          </Button>
        ) : (
          <Button
            type="button"
            disabled={pending}
            onClick={() => run(() => publishEventAction(eventId))}
          >
            Publish
          </Button>
        )}
        <Button
          type="button"
          variant="danger"
          disabled={pending}
          onClick={() => {
            if (window.confirm("Delete this event and its registrations?")) {
              run(() => deleteEventAction(eventId));
            }
          }}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
