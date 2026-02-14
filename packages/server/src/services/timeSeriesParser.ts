interface RawTimePoint {
  timestamp: Date;
  value: number | null;
}

/**
 * Parse the obfuscated JS array from dettaglio.php HTML.
 *
 * The HTML contains JavaScript like:
 *   var edfbdeacdebd = new Array();
 *   edfbdeacdebd[0] = new Array("70","13/02/2026 00.00","1.22","");
 *   edfbdeacdebd[1] = new Array("71","13/02/2026 00.05","1.22","");
 *
 * Variable name is random/obfuscated. We extract all `new Array("...")` entries.
 */
export function parseTimeSeriesHtml(html: string): RawTimePoint[] {
  // Match all: varName[N] = new Array("index","date","value","extra")
  const entryRegex = /\w+\[\d+\]\s*=\s*new\s+Array\("([^"]*)","([^"]*)","([^"]*)","([^"]*)"\)/g;
  const points: RawTimePoint[] = [];

  let match;
  while ((match = entryRegex.exec(html)) !== null) {
    const dateStr = match[2];  // "13/02/2026 00.00"
    const valueStr = match[3]; // "1.22"

    const timestamp = parseCfrDate(dateStr);
    if (!timestamp) continue;

    const value = valueStr && valueStr.trim() !== '' ? parseFloat(valueStr) : null;
    points.push({
      timestamp,
      value: value !== null && isNaN(value) ? null : value,
    });
  }

  return points;
}

/**
 * Parse CFR date format: "dd/mm/yyyy HH.mm" -> Date
 * CFR uses "ora solare" (CET = UTC+1)
 */
function parseCfrDate(dateStr: string): Date | null {
  const match = dateStr.match(/(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2})\.(\d{2})/);
  if (!match) return null;
  const [, day, month, year, hour, minute] = match;
  const iso = `${year}-${month}-${day}T${hour}:${minute}:00+01:00`;
  const date = new Date(iso);
  return isNaN(date.getTime()) ? null : date;
}
