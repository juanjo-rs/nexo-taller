function parseHex(hex: string): [number, number, number] {
  const valor = hex.trim();
  if (!/^#[0-9a-fA-F]{6}$/.test(valor)) {
    throw new Error(`Hex inválido: ${hex}`);
  }
  const limpio = valor.slice(1);
  return [
    parseInt(limpio.slice(0, 2), 16),
    parseInt(limpio.slice(2, 4), 16),
    parseInt(limpio.slice(4, 6), 16),
  ];
}

function linealizar(canal: number): number {
  const c = canal / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Luminancia relativa WCAG (0–1). */
export function luminancia(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return (
    0.2126 * linealizar(r) + 0.7152 * linealizar(g) + 0.0722 * linealizar(b)
  );
}

/** Razón de contraste WCAG, redondeada a dos decimales. */
export function contraste(a: string, b: string): number {
  const L1 = luminancia(a);
  const L2 = luminancia(b);
  const claro = Math.max(L1, L2);
  const oscuro = Math.min(L1, L2);
  return Math.round(((claro + 0.05) / (oscuro + 0.05)) * 100) / 100;
}

/** AA: normal ≥ 4.5; texto grande ≥ 3. */
export function cumpleAA(
  texto: string,
  fondo: string,
  grande = false,
): boolean {
  const ratio = contraste(texto, fondo);
  return grande ? ratio >= 3 : ratio >= 4.5;
}
