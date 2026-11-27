-- Black Friday + Navidad: 15% de descuento en todos los productos activos.
-- regular_price_cop guarda el precio normal (se muestra tachado en la tienda).
-- create_order sigue cobrando price_cop, así que el descuento aplica también al pagar.
alter table public.products add column if not exists regular_price_cop integer;

update public.products
set regular_price_cop = price_cop,
    price_cop = (round(price_cop * 0.85 / 100.0) * 100)::integer
where active and regular_price_cop is null;

-- Para terminar la campaña:
-- update public.products set price_cop = regular_price_cop, regular_price_cop = null
-- where regular_price_cop is not null;
