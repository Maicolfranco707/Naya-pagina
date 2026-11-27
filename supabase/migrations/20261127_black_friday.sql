-- Black Friday + Navidad: 15% de descuento en todos los productos activos, hasta el 30/nov/2026.
-- regular_price_cop guarda el precio normal (se muestra tachado en la tienda).
-- create_order sigue cobrando price_cop, así que el descuento aplica también al pagar.
alter table public.products add column if not exists regular_price_cop integer;

update public.products
set regular_price_cop = price_cop,
    price_cop = (round(price_cop * 0.85 / 100.0) * 100)::integer
where active and regular_price_cop is null;

-- El cupón de bienvenida no se suma al Black Friday: vuelve a funcionar el 1 de diciembre.
update public.coupons set starts_at = '2026-12-01 00:00:00-05' where code = 'BIENVENIDA10';

-- Fin automático: el 1 de diciembre a las 00:00 de Colombia (05:00 UTC) vuelven los precios normales.
create extension if not exists pg_cron;
select cron.schedule(
  'fin-black-friday-2026',
  '0 5 1 12 *',
  $$
    update public.products set price_cop = regular_price_cop, regular_price_cop = null
    where regular_price_cop is not null;
    select cron.unschedule('fin-black-friday-2026');
  $$
);
