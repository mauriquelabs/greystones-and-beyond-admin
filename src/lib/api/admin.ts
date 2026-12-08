import { apiRequest } from "@/lib/api/client";
import type {
  ContactRecord,
  Enquiry,
  Event,
  Paginated,
  Registration,
  TicketType,
  User,
  Venue,
} from "@/lib/types";

export async function listEvents(token: string, cursor?: string | null) {
  return apiRequest<Paginated<Event>>("/v1/admin/events", {
    token,
    query: { cursor: cursor ?? undefined, limit: 20 },
    raw: true,
  }).then((result) => {
    if (!result.ok) return result;
    const body = result.data as Paginated<Event>;
    return { ok: true as const, data: body, status: result.status };
  });
}

export async function getEvent(token: string, eventId: string) {
  return apiRequest<Event>(`/v1/admin/events/${eventId}`, { token });
}

export async function createEvent(
  token: string,
  payload: Record<string, unknown>,
) {
  return apiRequest<Event>("/v1/admin/events", {
    method: "POST",
    token,
    body: payload,
  });
}

export async function updateEvent(
  token: string,
  eventId: string,
  payload: Record<string, unknown>,
) {
  return apiRequest<Event>(`/v1/admin/events/${eventId}`, {
    method: "PATCH",
    token,
    body: payload,
  });
}

export async function publishEvent(token: string, eventId: string) {
  return apiRequest<Event>(`/v1/admin/events/${eventId}/publish`, {
    method: "POST",
    token,
  });
}

export async function unpublishEvent(token: string, eventId: string) {
  return apiRequest<Event>(`/v1/admin/events/${eventId}/unpublish`, {
    method: "POST",
    token,
  });
}

export async function deleteEvent(token: string, eventId: string) {
  return apiRequest<void>(`/v1/admin/events/${eventId}`, {
    method: "DELETE",
    token,
  });
}

export async function listRegistrations(token: string, eventId: string) {
  return apiRequest<Registration[]>(
    `/v1/admin/events/${eventId}/registrations`,
    { token },
  );
}

export async function listVenues(token: string, cursor?: string | null) {
  return apiRequest<Paginated<Venue>>("/v1/admin/venues", {
    token,
    query: { cursor: cursor ?? undefined, limit: 50 },
    raw: true,
  }).then((result) => {
    if (!result.ok) return result;
    return {
      ok: true as const,
      data: result.data as Paginated<Venue>,
      status: result.status,
    };
  });
}

export async function createVenue(
  token: string,
  payload: Record<string, unknown>,
) {
  return apiRequest<Venue>("/v1/admin/venues", {
    method: "POST",
    token,
    body: payload,
  });
}

export async function deleteVenue(token: string, venueId: string) {
  return apiRequest<void>(`/v1/admin/venues/${venueId}`, {
    method: "DELETE",
    token,
  });
}

export async function createTicket(
  token: string,
  payload: Record<string, unknown>,
) {
  return apiRequest<TicketType>("/v1/admin/ticket-types", {
    method: "POST",
    token,
    body: payload,
  });
}

export async function deleteTicket(token: string, ticketId: string) {
  return apiRequest<void>(`/v1/admin/ticket-types/${ticketId}`, {
    method: "DELETE",
    token,
  });
}

export async function listEnquiries(token: string, cursor?: string | null) {
  return apiRequest<Paginated<Enquiry>>("/v1/admin/enquiries", {
    token,
    query: { cursor: cursor ?? undefined, limit: 20 },
    raw: true,
  }).then((result) => {
    if (!result.ok) return result;
    return {
      ok: true as const,
      data: result.data as Paginated<Enquiry>,
      status: result.status,
    };
  });
}

export async function updateEnquiry(
  token: string,
  enquiryId: string,
  status: "new" | "closed",
) {
  return apiRequest<Enquiry>(`/v1/admin/enquiries/${enquiryId}`, {
    method: "PATCH",
    token,
    body: { status },
  });
}

export async function createOperatorAccount(
  token: string,
  payload: {
    email: string;
    password: string;
    name?: string | null;
  },
) {
  return apiRequest<User>("/v1/admin/create-account", {
    method: "POST",
    token,
    body: {
      email: payload.email,
      password: payload.password,
      name: payload.name ?? null,
      role: "operator",
    },
  });
}

export async function exportContacts(
  token: string,
  format: "json" | "csv",
): Promise<
  | { ok: true; data: ContactRecord[] | string; status: number }
  | { ok: false; status: number; body: unknown }
> {
  if (format === "json") {
    return apiRequest<ContactRecord[]>("/v1/admin/exports/contacts", {
      token,
      query: { format },
    });
  }

  const { getApiUrl } = await import("@/lib/api/client");
  try {
    const response = await fetch(
      `${getApiUrl()}/v1/admin/exports/contacts?format=csv`,
      {
        headers: {
          Accept: "text/csv",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      },
    );
    const text = await response.text();
    if (!response.ok) {
      let body: unknown = text;
      try {
        body = JSON.parse(text);
      } catch {
        /* keep text */
      }
      return { ok: false, status: response.status, body };
    }
    return { ok: true, data: text, status: response.status };
  } catch {
    return { ok: false, status: 0, body: null };
  }
}
