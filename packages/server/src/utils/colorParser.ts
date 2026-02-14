// CFR color codes mapping
// First letter: C=Codice, U=Ultimo, D=Dato
// Middle: S=Sopra, M=Medio, U=Ultimo
// Last letter: B=Blue, N=Nero, Y=Yellow, R=Red, G=Green

const CRITICAL_COLORS = new Set(['CSR', 'USR', 'CMR', 'UMR', 'DSR', 'DMR']);
const WARNING_COLORS = new Set(['CSY', 'USY', 'CMY', 'UMY', 'DSY', 'DMY']);

export function parseAlertLevel(colorCode: string | null | undefined): number {
  if (!colorCode) return 0;
  const code = colorCode.toUpperCase().trim();
  if (CRITICAL_COLORS.has(code)) return 2;
  if (WARNING_COLORS.has(code)) return 1;
  return 0;
}
