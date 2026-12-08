export type User = {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  roles: string[];
  locale: string;
  marketing_opt_in: boolean;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
};

export type TokenData = {
  access_token: string;
  token_type: string;
  user: User;
};

export type PaginatedMeta = {
  next_cursor: string | null;
  has_more: boolean;
};

export type Paginated<T> = {
  data: T[];
  meta: PaginatedMeta;
};

export type DataEnvelope<T> = {
  data: T;
};

export type Venue = {
  id: string;
  name: string;
  address: string | null;
  locality: string;
  geo_lat: number | null;
  geo_lng: number | null;
  created_at: string;
  updated_at: string;
};

export type TicketType = {
  id: string;
  event_id: string;
  name: string;
  price_cents: number;
  currency: string;
  quantity_total: number | null;
  spots_remaining: number | null;
  created_at: string;
  updated_at: string;
};

export type EventKind = "free_rsvp" | "paid_ticket" | "members_offer";
export type EventStatus = "draft" | "published" | "archived";

export type Event = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  starts_at: string;
  ends_at: string | null;
  venue_id: string | null;
  venue: Venue | null;
  cover_media_id: string | null;
  kind: EventKind | string;
  capacity: number | null;
  spots_remaining: number | null;
  membership_offer: boolean;
  status: EventStatus | string;
  published_at: string | null;
  ticket_types: TicketType[];
  created_at: string;
  updated_at: string;
};

export type Registration = {
  id: string;
  event_id: string;
  user_id: string | null;
  ticket_type_id: string | null;
  email: string;
  name: string;
  status: string;
  source: string;
  created_at: string;
  updated_at: string;
};

export type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  topic: string;
  body: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export type ContactRecord = {
  email: string;
  name: string | null;
  phone: string | null;
  source: string;
  marketing_opt_in: boolean;
};

export type ApiErrorResult = {
  ok: false;
  status: number;
  body: unknown;
};

export type ApiOkResult<T> = {
  ok: true;
  data: T;
  status: number;
};

export type ApiResult<T> = ApiOkResult<T> | ApiErrorResult;
