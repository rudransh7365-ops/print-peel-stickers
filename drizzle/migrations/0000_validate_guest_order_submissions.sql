DROP POLICY IF EXISTS "Authenticated users can place orders" ON public.orders;
DROP POLICY IF EXISTS "Guests can place orders" ON public.orders;

CREATE POLICY "Authenticated users can place orders"
ON public.orders
FOR INSERT
TO authenticated
WITH CHECK (
  length(btrim(customer_name)) BETWEEN 1 AND 200
  AND length(btrim(phone_no)) BETWEEN 10 AND 20
  AND regexp_replace(phone_no, '[^0-9]', '', 'g') ~ '^[0-9]{10,13}$'
  AND length(btrim(email)) BETWEEN 5 AND 254
  AND email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
  AND length(btrim(address)) BETWEEN 1 AND 500
  AND length(btrim(city)) BETWEEN 1 AND 100
  AND length(btrim(state)) BETWEEN 1 AND 100
  AND pincode ~ '^[0-9]{6}$'
  AND length(btrim(items)) BETWEEN 1 AND 10000
  AND length(btrim(google_maps_link)) BETWEEN 12 AND 2048
  AND (
    google_maps_link ~* '^https://(www\.)?google\.[a-z.]+/maps([/?#]|$)'
    OR google_maps_link ~* '^https://maps\.app\.goo\.gl/'
  )
  AND subtotal >= 0
  AND delivery_charge >= 0
  AND total = subtotal + delivery_charge
  AND is_free_delivery = (subtotal >= 180)
  AND delivery_charge = CASE
    WHEN subtotal >= 180 THEN 0
    WHEN lower(btrim(city)) LIKE '%gwl%' OR lower(btrim(city)) LIKE '%gwalior%' THEN 40
    ELSE 80
  END
);

CREATE POLICY "Guests can place orders"
ON public.orders
FOR INSERT
TO anon
WITH CHECK (
  length(btrim(customer_name)) BETWEEN 1 AND 200
  AND length(btrim(phone_no)) BETWEEN 10 AND 20
  AND regexp_replace(phone_no, '[^0-9]', '', 'g') ~ '^[0-9]{10,13}$'
  AND length(btrim(email)) BETWEEN 5 AND 254
  AND email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
  AND length(btrim(address)) BETWEEN 1 AND 500
  AND length(btrim(city)) BETWEEN 1 AND 100
  AND length(btrim(state)) BETWEEN 1 AND 100
  AND pincode ~ '^[0-9]{6}$'
  AND length(btrim(items)) BETWEEN 1 AND 10000
  AND length(btrim(google_maps_link)) BETWEEN 12 AND 2048
  AND (
    google_maps_link ~* '^https://(www\.)?google\.[a-z.]+/maps([/?#]|$)'
    OR google_maps_link ~* '^https://maps\.app\.goo\.gl/'
  )
  AND subtotal >= 0
  AND delivery_charge >= 0
  AND total = subtotal + delivery_charge
  AND is_free_delivery = (subtotal >= 180)
  AND delivery_charge = CASE
    WHEN subtotal >= 180 THEN 0
    WHEN lower(btrim(city)) LIKE '%gwl%' OR lower(btrim(city)) LIKE '%gwalior%' THEN 40
    ELSE 80
  END
);