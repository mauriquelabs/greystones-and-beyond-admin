"use client";

import { useState, useTransition } from "react";

import {
  setEnquiryStatusAction,
  type EnquiryActionState,
} from "@/app/actions/enquiries";
import { Button } from "@/components/ui/Button";
import formStyles from "@/components/ui/Form.module.css";

export function EnquiryStatusButton({
  enquiryId,
  status,
}: {
  enquiryId: string;
  status: string;
}) {
  const [state, setState] = useState<EnquiryActionState>({});
  const [pending, startTransition] = useTransition();
  const next = status === "closed" ? "new" : "closed";

  return (
    <div className={formStyles.stack}>
      {state.error ? <p className={formStyles.error}>{state.error}</p> : null}
      <Button
        type="button"
        variant="secondary"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            setState(await setEnquiryStatusAction(enquiryId, next));
          })
        }
      >
        {status === "closed" ? "Reopen" : "Close"}
      </Button>
    </div>
  );
}
