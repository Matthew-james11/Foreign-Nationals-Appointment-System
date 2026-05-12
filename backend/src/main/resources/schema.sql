create table if not exists admin_user (
  id bigint auto_increment primary key,
  username varchar(64) not null unique,
  password_hash varchar(255) not null,
  created_at timestamp not null default current_timestamp
);

create table if not exists reservation (
  id bigint auto_increment primary key,
  reservation_id varchar(36) not null unique,
  locale varchar(10) not null,
  date date not null,
  time_slot varchar(8) not null,
  party_size integer not null,
  name varchar(120) not null,
  email varchar(180) not null,
  country_code varchar(12) not null,
  phone varchar(40) not null,
  occasion_type varchar(80) not null,
  notes varchar(500),
  deposit_amount decimal(10,2) not null,
  deposit_currency varchar(8) not null,
  deposit_status varchar(24) not null default 'pending',
  reservation_status varchar(24) not null default 'pending',
  payment_intent_id varchar(120),
  stripe_session_id varchar(120),
  created_at timestamp not null default current_timestamp
);

create table if not exists reservation_slot_lock (
  id bigint auto_increment primary key,
  date date not null,
  time_slot varchar(8) not null,
  unique key reservation_slot_lock_date_time_uq (date, time_slot)
);

create index reservation_date_time_idx on reservation(date, time_slot);
create index reservation_capacity_lookup_idx
  on reservation(date, reservation_status, deposit_status, time_slot);
