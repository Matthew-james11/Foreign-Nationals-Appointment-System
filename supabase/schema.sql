create table if not exists reservations (
  id bigint generated always as identity primary key,
  reservation_id uuid not null unique,
  locale text not null,
  date date not null,
  time_slot text not null,
  party_size integer not null,
  name text not null,
  email text not null,
  country_code text not null,
  phone text not null,
  occasion_type text not null,
  notes text,
  deposit_amount numeric(10,2) not null,
  deposit_currency text not null,
  deposit_status text not null default 'pending',
  reservation_status text not null default 'pending',
  payment_intent_id text,
  created_at timestamptz not null default now()
);

create index if not exists reservations_date_time_idx on reservations(date, time_slot);
