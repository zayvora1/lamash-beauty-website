create table if not exists services (
  id serial primary key,
  name text not null,
  category text not null,
  sample_price boolean not null default true,
  active boolean not null default true
);

create table if not exists bookings (
  id serial primary key,
  full_name text not null,
  whatsapp text,
  service text not null,
  preferred_time text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

insert into services (name, category) values
  ('Acrylic Nail Set', 'nails'),
  ('Gel Overlay', 'nails'),
  ('Cluster Lashes', 'lashes')
on conflict do nothing;
