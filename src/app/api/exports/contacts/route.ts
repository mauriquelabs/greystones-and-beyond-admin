import { NextResponse } from "next/server";

import { exportContacts } from "@/lib/api/admin";
import { formatApiError } from "@/lib/api/client";
import { getToken, requireOperator } from "@/lib/auth";

export async function GET(request: Request) {
  await requireOperator();
  const token = await getToken();
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") === "csv" ? "csv" : "json";
  const result = await exportContacts(token, format);

  if (!result.ok) {
    return NextResponse.json(
      { error: formatApiError(result) },
      { status: result.status || 502 },
    );
  }

  if (format === "csv") {
    const body =
      typeof result.data === "string"
        ? result.data
        : JSON.stringify(result.data);
    return new NextResponse(body, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="contacts.csv"',
      },
    });
  }

  return new NextResponse(JSON.stringify(result.data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="contacts.json"',
    },
  });
}
