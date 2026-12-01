-- Envío por municipio (generado desde utils/envios.ts y utils/municipios.ts; no editar a mano).
-- Zona de cada municipio que no es "municipio" (el resto de Colombia cae en "municipio").
create table if not exists public.shipping_zones (
  departamento text not null,
  municipio text not null,
  zona text not null,
  primary key (departamento, municipio)
);
create table if not exists public.shipping_rates (
  zona text primary key,
  costo integer not null,
  gratis_desde_150 boolean not null
);
alter table public.shipping_zones enable row level security;
alter table public.shipping_rates enable row level security;
revoke all on public.shipping_zones, public.shipping_rates from anon, authenticated;

truncate public.shipping_zones;
insert into public.shipping_zones (departamento, municipio, zona) values
  ('amazonas', 'leticia', 'especial'),
  ('amazonas', 'puerto narino', 'especial'),
  ('antioquia', 'abejorral', 'regional'),
  ('antioquia', 'abriaqui', 'regional'),
  ('antioquia', 'alejandria', 'regional'),
  ('antioquia', 'amaga', 'regional'),
  ('antioquia', 'amalfi', 'regional'),
  ('antioquia', 'andes', 'regional'),
  ('antioquia', 'angelopolis', 'regional'),
  ('antioquia', 'angostura', 'regional'),
  ('antioquia', 'anori', 'regional'),
  ('antioquia', 'anza', 'regional'),
  ('antioquia', 'apartado', 'regional'),
  ('antioquia', 'arboletes', 'regional'),
  ('antioquia', 'argelia', 'regional'),
  ('antioquia', 'armenia', 'regional'),
  ('antioquia', 'barbosa', 'metropolitana'),
  ('antioquia', 'bello', 'metropolitana'),
  ('antioquia', 'belmira', 'regional'),
  ('antioquia', 'betania', 'regional'),
  ('antioquia', 'betulia', 'regional'),
  ('antioquia', 'briceno', 'regional'),
  ('antioquia', 'buritica', 'regional'),
  ('antioquia', 'caicedo', 'regional'),
  ('antioquia', 'caldas', 'metropolitana'),
  ('antioquia', 'campamento', 'regional'),
  ('antioquia', 'caracoli', 'regional'),
  ('antioquia', 'caramanta', 'regional'),
  ('antioquia', 'carepa', 'regional'),
  ('antioquia', 'carolina del principe', 'regional'),
  ('antioquia', 'caucasia', 'regional'),
  ('antioquia', 'canasgordas', 'regional'),
  ('antioquia', 'chigorodo', 'regional'),
  ('antioquia', 'cisneros', 'regional'),
  ('antioquia', 'ciudad bolivar', 'regional'),
  ('antioquia', 'cocorna', 'regional'),
  ('antioquia', 'concepcion', 'regional'),
  ('antioquia', 'concordia', 'regional'),
  ('antioquia', 'copacabana', 'metropolitana'),
  ('antioquia', 'caceres', 'regional'),
  ('antioquia', 'dabeiba', 'regional'),
  ('antioquia', 'donmatias', 'regional'),
  ('antioquia', 'ebejico', 'regional'),
  ('antioquia', 'el bagre', 'regional'),
  ('antioquia', 'el carmen de viboral', 'regional'),
  ('antioquia', 'el penol', 'regional'),
  ('antioquia', 'el retiro', 'regional'),
  ('antioquia', 'el santuario', 'regional'),
  ('antioquia', 'entrerrios', 'regional'),
  ('antioquia', 'envigado', 'metropolitana'),
  ('antioquia', 'fredonia', 'regional'),
  ('antioquia', 'frontino', 'regional'),
  ('antioquia', 'giraldo', 'regional'),
  ('antioquia', 'girardota', 'metropolitana'),
  ('antioquia', 'granada', 'regional'),
  ('antioquia', 'guadalupe', 'regional'),
  ('antioquia', 'guarne', 'regional'),
  ('antioquia', 'guatape', 'regional'),
  ('antioquia', 'gomez plata', 'regional'),
  ('antioquia', 'heliconia', 'regional'),
  ('antioquia', 'hispania', 'regional'),
  ('antioquia', 'itagui', 'metropolitana'),
  ('antioquia', 'ituango', 'regional'),
  ('antioquia', 'jardin', 'regional'),
  ('antioquia', 'jerico', 'regional'),
  ('antioquia', 'la ceja', 'regional'),
  ('antioquia', 'la estrella', 'metropolitana'),
  ('antioquia', 'la pintada', 'regional'),
  ('antioquia', 'la union', 'regional'),
  ('antioquia', 'liborina', 'regional'),
  ('antioquia', 'maceo', 'regional'),
  ('antioquia', 'marinilla', 'regional'),
  ('antioquia', 'medellin', 'metropolitana'),
  ('antioquia', 'montebello', 'regional'),
  ('antioquia', 'murindo', 'regional'),
  ('antioquia', 'mutata', 'regional'),
  ('antioquia', 'narino', 'regional'),
  ('antioquia', 'nechi', 'regional'),
  ('antioquia', 'necocli', 'regional'),
  ('antioquia', 'olaya', 'regional'),
  ('antioquia', 'peque', 'regional'),
  ('antioquia', 'pueblorrico', 'regional'),
  ('antioquia', 'puerto berrio', 'regional'),
  ('antioquia', 'puerto nare', 'regional'),
  ('antioquia', 'puerto triunfo', 'regional'),
  ('antioquia', 'remedios', 'regional'),
  ('antioquia', 'rionegro', 'regional'),
  ('antioquia', 'sabanalarga', 'regional'),
  ('antioquia', 'sabaneta', 'metropolitana'),
  ('antioquia', 'salgar', 'regional'),
  ('antioquia', 'san andres de cuerquia', 'regional'),
  ('antioquia', 'san carlos', 'regional'),
  ('antioquia', 'san francisco', 'regional'),
  ('antioquia', 'san jeronimo', 'regional'),
  ('antioquia', 'san jose de la montana', 'regional'),
  ('antioquia', 'san juan de uraba', 'regional'),
  ('antioquia', 'san luis', 'regional'),
  ('antioquia', 'san pedro de los milagros', 'regional'),
  ('antioquia', 'san pedro de uraba', 'regional'),
  ('antioquia', 'san rafael', 'regional'),
  ('antioquia', 'san roque', 'regional'),
  ('antioquia', 'san vicente', 'regional'),
  ('antioquia', 'santa barbara', 'regional'),
  ('antioquia', 'santa fe de antioquia', 'regional'),
  ('antioquia', 'santa rosa de osos', 'regional'),
  ('antioquia', 'santo domingo', 'regional'),
  ('antioquia', 'segovia', 'regional'),
  ('antioquia', 'sonson', 'regional'),
  ('antioquia', 'sopetran', 'regional'),
  ('antioquia', 'taraza', 'regional'),
  ('antioquia', 'tarso', 'regional'),
  ('antioquia', 'titiribi', 'regional'),
  ('antioquia', 'toledo', 'regional'),
  ('antioquia', 'turbo', 'regional'),
  ('antioquia', 'tamesis', 'regional'),
  ('antioquia', 'uramita', 'regional'),
  ('antioquia', 'urrao', 'regional'),
  ('antioquia', 'valdivia', 'regional'),
  ('antioquia', 'valparaiso', 'regional'),
  ('antioquia', 'vegachi', 'regional'),
  ('antioquia', 'venecia', 'regional'),
  ('antioquia', 'vigia del fuerte', 'regional'),
  ('antioquia', 'yali', 'regional'),
  ('antioquia', 'yarumal', 'regional'),
  ('antioquia', 'yolombo', 'regional'),
  ('antioquia', 'yondo', 'regional'),
  ('antioquia', 'zaragoza', 'regional'),
  ('arauca', 'arauca', 'nacional'),
  ('atlantico', 'barranquilla', 'nacional'),
  ('atlantico', 'malambo', 'nacional'),
  ('atlantico', 'puerto colombia', 'nacional'),
  ('atlantico', 'soledad', 'nacional'),
  ('bogota d.c.', 'bogota d.c.', 'nacional'),
  ('bolivar', 'cartagena de indias', 'nacional'),
  ('bolivar', 'turbaco', 'nacional'),
  ('boyaca', 'duitama', 'nacional'),
  ('boyaca', 'sogamoso', 'nacional'),
  ('boyaca', 'tunja', 'nacional'),
  ('caldas', 'manizales', 'regional'),
  ('caldas', 'villamaria', 'nacional'),
  ('caqueta', 'florencia', 'nacional'),
  ('casanare', 'yopal', 'nacional'),
  ('cauca', 'popayan', 'nacional'),
  ('cesar', 'aguachica', 'nacional'),
  ('cesar', 'valledupar', 'nacional'),
  ('cundinamarca', 'cajica', 'nacional'),
  ('cundinamarca', 'chia', 'nacional'),
  ('cundinamarca', 'facatativa', 'nacional'),
  ('cundinamarca', 'funza', 'nacional'),
  ('cundinamarca', 'fusagasuga', 'nacional'),
  ('cundinamarca', 'girardot', 'nacional'),
  ('cundinamarca', 'madrid', 'nacional'),
  ('cundinamarca', 'mosquera', 'nacional'),
  ('cundinamarca', 'soacha', 'nacional'),
  ('cundinamarca', 'zipaquira', 'nacional'),
  ('cordoba', 'cerete', 'nacional'),
  ('cordoba', 'lorica', 'nacional'),
  ('cordoba', 'montelibano', 'nacional'),
  ('cordoba', 'monteria', 'regional'),
  ('cordoba', 'sahagun', 'nacional'),
  ('guainia', 'inirida', 'especial'),
  ('huila', 'neiva', 'nacional'),
  ('la guajira', 'maicao', 'nacional'),
  ('la guajira', 'riohacha', 'nacional'),
  ('magdalena', 'cienaga', 'nacional'),
  ('magdalena', 'santa marta', 'nacional'),
  ('meta', 'acacias', 'nacional'),
  ('meta', 'villavicencio', 'nacional'),
  ('narino', 'ipiales', 'nacional'),
  ('narino', 'pasto', 'nacional'),
  ('narino', 'tumaco', 'nacional'),
  ('norte de santander', 'cucuta', 'nacional'),
  ('norte de santander', 'los patios', 'nacional'),
  ('norte de santander', 'villa del rosario', 'nacional'),
  ('putumayo', 'mocoa', 'nacional'),
  ('quindio', 'armenia', 'regional'),
  ('quindio', 'calarca', 'nacional'),
  ('risaralda', 'dosquebradas', 'nacional'),
  ('risaralda', 'pereira', 'regional'),
  ('santander', 'barrancabermeja', 'nacional'),
  ('santander', 'bucaramanga', 'nacional'),
  ('santander', 'floridablanca', 'nacional'),
  ('santander', 'giron', 'nacional'),
  ('santander', 'piedecuesta', 'nacional'),
  ('sucre', 'sincelejo', 'nacional'),
  ('tolima', 'el espinal', 'nacional'),
  ('tolima', 'ibague', 'nacional'),
  ('valle del cauca', 'buga', 'nacional'),
  ('valle del cauca', 'cali', 'regional'),
  ('valle del cauca', 'cartago', 'nacional'),
  ('valle del cauca', 'jamundi', 'nacional'),
  ('valle del cauca', 'palmira', 'nacional'),
  ('valle del cauca', 'tulua', 'nacional'),
  ('valle del cauca', 'yumbo', 'nacional'),
  ('vaupes', 'caruru', 'especial'),
  ('vaupes', 'mitu', 'especial'),
  ('vaupes', 'taraira', 'especial'),
  ('vichada', 'cumaribo', 'especial'),
  ('vichada', 'la primavera', 'especial'),
  ('vichada', 'puerto carreno', 'especial'),
  ('vichada', 'santa rosalia', 'especial');

truncate public.shipping_rates;
insert into public.shipping_rates (zona, costo, gratis_desde_150) values
  ('metropolitana', 8000, true),
  ('regional', 11000, true),
  ('nacional', 16000, true),
  ('municipio', 18000, true),
  ('especial', 38000, false);

create or replace function public.normalizar_lugar(p text)
returns text language sql immutable set search_path = '' as $f$
  select btrim(regexp_replace(lower(translate(coalesce(p, ''),
    'ÁÉÍÓÚÜÑáéíóúüñ', 'AEIOUUNaeiouun')), '\s+', ' ', 'g'));
$f$;

create or replace function public.shipping_quote(p_region text, p_city text, p_subtotal integer)
returns integer language sql stable security definer set search_path = '' as $f$
  with zona as (
    select coalesce((
      select z.zona from public.shipping_zones z
      where z.departamento = public.normalizar_lugar(p_region)
        and z.municipio = public.normalizar_lugar(p_city)
    ), 'municipio') as zona
  )
  select case when r.gratis_desde_150 and p_subtotal >= 150000 then 0 else r.costo end
  from public.shipping_rates r join zona on r.zona = zona.zona;
$f$;

-- create_order ahora cotiza con el municipio
do $do$
declare v_def text;
begin
  select pg_get_functiondef(p.oid) into v_def
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = 'create_order';
  if position('public.shipping_quote(v_region, v_subtotal - v_discount)' in v_def) = 0 then
    raise exception 'create_order no tiene la llamada esperada a shipping_quote';
  end if;
  execute replace(v_def, 'public.shipping_quote(v_region, v_subtotal - v_discount)', 'public.shipping_quote(v_region, v_city, v_subtotal - v_discount)');
end $do$;

drop function if exists public.shipping_quote(text, integer);
