"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  createEvent,
  createTicket,
  createVenue,
  deleteEvent,
  deleteTicket,
  deleteVenue,
  publishEvent,
  unpublishEvent,
  updateEvent,
} from "@/lib/api/admin";
import { formatApiError } from "@/lib/api/client";
import { requireOperator } from "@/lib/auth";
import { wallTimeToIso } from "@/lib/format";

export type ActionState = {
  error?: string;
  success?: string;
};

function optionalString(value: FormDataEntryValue | null): string | null {
  const text = String(value ?? "").trim();
  return text ? text : null;
}

function optionalInt(value: FormDataEntryValue | null): number | null {
  const text = String(value ?? "").trim();
  if (!text) return null;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : null;
}

function eventPayloadFromForm(formData: FormData): Record<string, unknown> {
  const endsAt = optionalString(formData.get("ends_at"));
  const venueId = optionalString(formData.get("venue_id"));
  const capacity = optionalInt(formData.get("capacity"));
  const kind = String(formData.get("kind") ?? "free_rsvp");

  return {
    title: String(formData.get("title") ?? "").trim(),
    slug: optionalString(formData.get("slug")),
    summary: String(formData.get("summary") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    starts_at: wallTimeToIso(String(formData.get("starts_at") ?? "")),
    ends_at: endsAt ? wallTimeToIso(endsAt) : null,
    venue_id: venueId,
    kind,
    capacity,
    membership_offer:
      formData.get("membership_offer") === "on" || kind === "members_offer",
  };
}

export async function createEventAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { token } = await requireOperator();
  try {
    const result = await createEvent(token, eventPayloadFromForm(formData));
    if (!result.ok) return { error: formatApiError(result) };
    revalidatePath("/events");
    redirect(`/events/${result.data.id}`);
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error;
    return {
      error: error instanceof Error ? error.message : "Could not create event.",
    };
  }
}

export async function updateEventAction(
  eventId: string,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { token } = await requireOperator();
  try {
    const result = await updateEvent(token, eventId, eventPayloadFromForm(formData));
    if (!result.ok) return { error: formatApiError(result) };
    revalidatePath("/events");
    revalidatePath(`/events/${eventId}`);
    return { success: "Event saved." };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Could not update event.",
    };
  }
}

export async function publishEventAction(eventId: string): Promise<ActionState> {
  const { token } = await requireOperator();
  const result = await publishEvent(token, eventId);
  if (!result.ok) return { error: formatApiError(result) };
  revalidatePath("/events");
  revalidatePath(`/events/${eventId}`);
  return { success: "Event published." };
}

export async function unpublishEventAction(
  eventId: string,
): Promise<ActionState> {
  const { token } = await requireOperator();
  const result = await unpublishEvent(token, eventId);
  if (!result.ok) return { error: formatApiError(result) };
  revalidatePath("/events");
  revalidatePath(`/events/${eventId}`);
  return { success: "Event unpublished." };
}

export async function deleteEventAction(eventId: string): Promise<ActionState> {
  const { token } = await requireOperator();
  const result = await deleteEvent(token, eventId);
  if (!result.ok) return { error: formatApiError(result) };
  revalidatePath("/events");
  redirect("/events");
}

export async function createTicketAction(
  eventId: string,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { token } = await requireOperator();
  const priceEuros = Number(String(formData.get("price_euros") ?? "0"));
  const result = await createTicket(token, {
    event_id: eventId,
    name: String(formData.get("name") ?? "").trim(),
    price_cents: Math.round(priceEuros * 100),
    currency: "EUR",
    quantity_total: optionalInt(formData.get("quantity_total")),
  });
  if (!result.ok) return { error: formatApiError(result) };
  revalidatePath(`/events/${eventId}`);
  return { success: "Ticket type added." };
}

export async function deleteTicketAction(
  eventId: string,
  ticketId: string,
): Promise<ActionState> {
  const { token } = await requireOperator();
  const result = await deleteTicket(token, ticketId);
  if (!result.ok) return { error: formatApiError(result) };
  revalidatePath(`/events/${eventId}`);
  return { success: "Ticket type removed." };
}

export async function createVenueAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { token } = await requireOperator();
  const result = await createVenue(token, {
    name: String(formData.get("name") ?? "").trim(),
    address: optionalString(formData.get("address")),
    locality: String(formData.get("locality") ?? "").trim(),
  });
  if (!result.ok) return { error: formatApiError(result) };
  revalidatePath("/venues");
  revalidatePath("/events/new");
  return { success: "Venue created." };
}

export async function deleteVenueAction(venueId: string): Promise<ActionState> {
  const { token } = await requireOperator();
  const result = await deleteVenue(token, venueId);
  if (!result.ok) return { error: formatApiError(result) };
  revalidatePath("/venues");
  return { success: "Venue deleted." };
}
