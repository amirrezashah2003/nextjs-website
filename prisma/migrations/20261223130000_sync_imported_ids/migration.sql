DO $sync$
DECLARE
  table_name text;
  id_sequence regclass;
  highest_id bigint;
  next_id bigint;
BEGIN
  FOREACH table_name IN ARRAY ARRAY['User', 'Product', 'Cart', 'CartItem']
  LOOP
    EXECUTE format('LOCK TABLE %I IN SHARE ROW EXCLUSIVE MODE', table_name);
    id_sequence := pg_get_serial_sequence(format('%I', table_name), 'id')::regclass;
    EXECUTE format('SELECT max(id) FROM %I', table_name) INTO highest_id;
    EXECUTE format('SELECT last_value + is_called::int FROM %s', id_sequence) INTO next_id;
    IF highest_id >= next_id THEN
      PERFORM setval(id_sequence, highest_id, true);
    END IF;
  END LOOP;
END
$sync$;
