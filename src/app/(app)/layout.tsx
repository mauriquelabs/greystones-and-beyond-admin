import type { ReactNode } from "react";

import { requireOperator } from "@/lib/auth";

export default async function AppLayout({ children }: { children: ReactNode }) {
  await requireOperator();
  return children;
}
