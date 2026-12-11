create table sellers(
 id uuid primary key references auth.users on delete cascade,
 name text not null,
 whatsapp text not null check (whatsapp ~ '^[0-9]{8,15}$'),
 code text unique not null default substr(replace(gen_random_uuid()::text,'-',''),1,16),
 active boolean not null default true);
create table products(
 id uuid primary key default gen_random_uuid(),
 seller_id uuid not null default auth.uid() references sellers on delete cascade,
 name text not null, description text, price numeric check (price>=0),
 category text not null, condition text,
 status text not null default 'disponible' check (status in ('disponible','reservado','vendido')),
 hidden boolean not null default false,
 photos text[] not null default '{}',
 created_at timestamptz not null default now());
alter table sellers enable row level security;
alter table products enable row level security;
create policy own_s on sellers for all using (id=auth.uid()) with check (id=auth.uid());
create policy own_p on products for all using (seller_id=auth.uid()) with check (seller_id=auth.uid());
create function catalogo(c text) returns json language sql security definer set search_path=public as $$
 select json_build_object('seller',json_build_object('name',s.name,'whatsapp',s.whatsapp),
  'items',coalesce((select json_agg(p order by p.created_at desc) from products p where p.seller_id=s.id and not p.hidden),'[]'))
 from sellers s where s.code=c and s.active $$;
insert into storage.buckets(id,name,public) values('fotos','fotos',true);
create policy fotos_own on storage.objects for all to authenticated
 using (bucket_id='fotos' and (storage.foldername(name))[1]=auth.uid()::text)
 with check (bucket_id='fotos' and (storage.foldername(name))[1]=auth.uid()::text);
