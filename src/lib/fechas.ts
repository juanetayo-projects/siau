// Toda la app trabaja en hora de Bogotá (UTC-5, sin horario de verano), sin
// depender de la zona horaria del equipo. La base guarda los instantes en UTC.
// No usar `toISOString().slice(0, 10)` para "hoy": desde las 7 p. m. devuelve mañana.
export const ZONA_HORARIA = 'America/Bogota'
const DESFASE = '-05:00'

type Instante = string | number | Date

const fmtIso = new Intl.DateTimeFormat('en-US', { timeZone: ZONA_HORARIA, year: 'numeric', month: '2-digit', day: '2-digit' })
const fmtHora = new Intl.DateTimeFormat('en-US', { timeZone: ZONA_HORARIA, hour: '2-digit', hourCycle: 'h23' })

/** Día calendario en Bogotá (AAAA-MM-DD) de un instante. Una fecha sin hora se devuelve igual. */
export function fechaBogota(v: Instante): string {
  if (typeof v === 'string' && v.length <= 10) return v
  const p = Object.fromEntries(fmtIso.formatToParts(new Date(v)).map((x) => [x.type, x.value]))
  return `${p.year}-${p.month}-${p.day}`
}

/** Hoy en Bogotá (AAAA-MM-DD). */
export function hoyBogota(): string { return fechaBogota(new Date()) }

/** Hora del día (0-23) en Bogotá. */
export function horaBogota(v: Instante): number { return Number(fmtHora.format(new Date(v))) }

/** Límites de un día de Bogotá, para filtrar columnas timestamptz. */
export function inicioDia(fecha: string): string { return `${fecha}T00:00:00${DESFASE}` }
export function finDia(fecha: string): string { return `${fecha}T23:59:59.999${DESFASE}` }

/** Suma días a una fecha AAAA-MM-DD. */
export function sumarDias(fecha: string, dias: number): string {
  return new Date(Date.parse(`${fecha}T00:00:00Z`) + dias * 86400000).toISOString().slice(0, 10)
}

/** Días calendario entre dos fechas AAAA-MM-DD. */
export function diasEntre(desde: string, hasta: string): number {
  return Math.round((Date.parse(`${hasta}T00:00:00Z`) - Date.parse(`${desde}T00:00:00Z`)) / 86400000)
}

/** Día de la semana de una fecha AAAA-MM-DD: 0=Lun .. 6=Dom. */
export function diaSemanaLunes0(fecha: string): number {
  return (new Date(`${fecha}T00:00:00Z`).getUTCDay() + 6) % 7
}

export function textoFecha(v: Instante): string {
  return new Date(typeof v === 'string' && v.length <= 10 ? inicioDia(v) : v).toLocaleDateString('es-CO', { timeZone: ZONA_HORARIA })
}

export function textoFechaHora(v: Instante): string {
  return new Date(v).toLocaleString('es-CO', { timeZone: ZONA_HORARIA })
}
