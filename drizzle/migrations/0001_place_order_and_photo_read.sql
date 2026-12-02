CREATE POLICY "Admins read product photos" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'product-images' AND public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.place_order(
  p_customer_name text,
  p_phone text,
  p_address text,
  p_area text,
  p_note text,
  p_product_id uuid,
  p_size text,
  p_quantity integer
)
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_product public.products%ROWTYPE;
  v_unit integer;
  v_number bigint;
BEGIN
  IF p_customer_name IS NULL OR length(trim(p_customer_name)) NOT BETWEEN 2 AND 100 THEN
    RAISE EXCEPTION 'invalid_name';
  END IF;
  IF p_phone IS NULL OR trim(p_phone) !~ '^\+?[0-9][0-9 -]{7,17}$' THEN
    RAISE EXCEPTION 'invalid_phone';
  END IF;
  IF p_address IS NULL OR length(trim(p_address)) NOT BETWEEN 5 AND 300 THEN
    RAISE EXCEPTION 'invalid_address';
  END IF;
  IF p_area IS NULL OR length(trim(p_area)) NOT BETWEEN 2 AND 100 THEN
    RAISE EXCEPTION 'invalid_area';
  END IF;
  IF length(coalesce(p_note, '')) > 500 THEN
    RAISE EXCEPTION 'invalid_note';
  END IF;
  IF p_quantity IS NULL OR p_quantity NOT BETWEEN 1 AND 10 THEN
    RAISE EXCEPTION 'invalid_quantity';
  END IF;

  SELECT * INTO v_product FROM public.products
  WHERE id = p_product_id AND show_on_store AND available;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'product_unavailable';
  END IF;
  IF NOT (p_size = ANY (v_product.sizes)) THEN
    RAISE EXCEPTION 'invalid_size';
  END IF;

  v_unit := CASE
    WHEN v_product.discount_price IS NOT NULL AND v_product.discount_price < v_product.price
      THEN v_product.discount_price
    ELSE v_product.price
  END;

  INSERT INTO public.orders (customer_name, phone, address, area, note, items, total)
  VALUES (
    trim(p_customer_name), trim(p_phone), trim(p_address), trim(p_area), trim(coalesce(p_note, '')),
    jsonb_build_array(jsonb_build_object(
      'product_id', v_product.id, 'name', v_product.name, 'code', v_product.code,
      'size', p_size, 'quantity', p_quantity, 'unit_price', v_unit
    )),
    v_unit * p_quantity
  )
  RETURNING order_number INTO v_number;

  RETURN v_number;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.place_order(text, text, text, text, text, uuid, text, integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.place_order(text, text, text, text, text, uuid, text, integer) TO anon, authenticated, service_role;