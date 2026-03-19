
-- Server-side trigger to enforce ticket pricing and status on INSERT
-- Reads unit_price from settings table and recalculates total
-- Forces status to 'paid' (actual payment verification will override later)
CREATE OR REPLACE FUNCTION public.enforce_ticket_pricing()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_price integer;
BEGIN
  -- Get the canonical ticket price from settings (default 50 if not set)
  SELECT COALESCE(value::integer, 50) INTO v_price
  FROM settings WHERE key = 'ticket_price';
  
  IF v_price IS NULL THEN
    v_price := 50;
  END IF;

  -- Override client-supplied values
  NEW.unit_price := v_price;
  NEW.total := v_price * NEW.quantity;
  NEW.status := 'paid';
  NEW.redeemed_at := NULL;
  NEW.redeemed_by := NULL;

  RETURN NEW;
END;
$$;

-- Attach trigger BEFORE INSERT
DROP TRIGGER IF EXISTS trg_enforce_ticket_pricing ON public.tickets;
CREATE TRIGGER trg_enforce_ticket_pricing
  BEFORE INSERT ON public.tickets
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_ticket_pricing();
