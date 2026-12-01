-- Admin: estados automáticos, archivar/eliminar pedidos y temas de temporada.

-- 1) Fecha de envío y archivo
alter table public.orders add column if not exists shipped_at timestamptz;
alter table public.orders add column if not exists archived_at timestamptz;
create index if not exists orders_archived_at_idx on public.orders (archived_at, created_at desc);

update public.orders set shipped_at = coalesce(updated_at, created_at)
where order_status = 'shipped' and shipped_at is null;

-- Cuando un pedido pasa a "Enviado" (al poner la guía) se guarda la fecha.
create or replace function public.marcar_fecha_envio()
returns trigger language plpgsql set search_path = '' as $f$
begin
  if new.order_status = 'shipped' and old.order_status is distinct from 'shipped' then
    new.shipped_at := now();
  end if;
  return new;
end;
$f$;

drop trigger if exists orders_fecha_envio on public.orders;
create trigger orders_fecha_envio before update of order_status on public.orders
for each row execute function public.marcar_fecha_envio();

grant update (archived_at) on public.orders to authenticated;

-- 2) El administrador puede eliminar pedidos que nunca se pagaron (los pagados solo se archivan).
drop policy if exists "Admins delete unpaid orders" on public.orders;
create policy "Admins delete unpaid orders"
  on public.orders for delete to authenticated
  using (public.is_admin() and payment_status <> 'approved');
grant delete on public.orders to authenticated;

-- 3) A los 8 días de enviado, el pedido pasa solo a "Entregado" (todos los días a la 1 a. m. de Colombia).
do $do$
begin
  if exists (select 1 from cron.job where jobname = 'pedidos-entregados-8-dias') then
    perform cron.unschedule('pedidos-entregados-8-dias');
  end if;
end $do$;

select cron.schedule('pedidos-entregados-8-dias', '0 6 * * *', $job$
  update public.orders
  set order_status = 'completed', updated_at = now()
  where order_status = 'shipped' and shipped_at < now() - interval '8 days';
$job$);

-- 4) Tema de temporada (Admin → Temas). La tienda lo lee sin iniciar sesión; solo esa clave es pública.
insert into public.store_settings (key, value)
values ('tema_tienda', jsonb_build_object(
  'tema', 'navidad',
  'inicio', null,
  'fin', '2027-01-02T05:00:00.000Z',
  'texto', 'Feliz Navidad · Regala NAYA esta temporada',
  'cuentaRegresiva', false
))
on conflict (key) do nothing;

drop policy if exists "Anyone reads store theme" on public.store_settings;
create policy "Anyone reads store theme"
  on public.store_settings for select to anon, authenticated
  using (key = 'tema_tienda');
grant select on public.store_settings to anon;

select
  (select count(*) from public.orders where order_status = 'shipped' and shipped_at is null) as enviados_sin_fecha,
  (select jobname from cron.job where jobname = 'pedidos-entregados-8-dias') as cron,
  (select value->>'tema' from public.store_settings where key = 'tema_tienda') as tema;
