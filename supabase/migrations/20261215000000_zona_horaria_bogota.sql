-- La base trabaja en UTC: current_date pasa a "mañana" desde las 7 p. m. de Bogotá.
-- Se fija la zona horaria solo en la función que usa current_date, sin cambiar la
-- configuración global (la base la comparten las apps originales de PQRSF).
alter function public.pqrsf_registrar_respuesta(bigint, uuid, jsonb)
  set timezone to 'America/Bogota';
