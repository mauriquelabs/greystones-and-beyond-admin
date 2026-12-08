"use client";

import type { ReactNode } from "react";

export function ConfirmForm({
  action,
  message,
  children,
  className,
}: {
  action: () => void | Promise<void>;
  message: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <form
      className={className}
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(message)) {
          event.preventDefault();
        }
      }}
    >
      {children}
    </form>
  );
}
