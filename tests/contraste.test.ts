import { describe, expect, it } from "vitest";
import {
  contraste,
  cumpleAA,
  luminancia,
} from "../packages/estilos/contraste";

describe("contraste WCAG", () => {
  it("negro sobre blanco es 21", () => {
    expect(contraste("#000000", "#ffffff")).toBe(21);
    expect(contraste("#ffffff", "#000000")).toBe(21);
  });

  it("lima sobre fondo NEXO", () => {
    expect(contraste("#c9ee85", "#0c181a")).toBe(13.82);
  });

  it("texto, texto suave y tenue sobre superficie", () => {
    expect(cumpleAA("#eef1e8", "#142426")).toBe(true); // niebla-50 / pino-800
    expect(cumpleAA("#c0d0c6", "#142426")).toBe(true); // niebla-200
    expect(cumpleAA("#a4b5b3", "#142426")).toBe(true); // niebla-300
  });

  it("acento sobre fondo y texto sobre acento (lima y oro)", () => {
    expect(cumpleAA("#c9ee85", "#0c181a")).toBe(true);
    expect(cumpleAA("#142320", "#c9ee85")).toBe(true);
    expect(cumpleAA("#dfc48a", "#0c181a")).toBe(true);
    expect(cumpleAA("#142320", "#dfc48a")).toBe(true);
  });

  it("#777 sobre blanco: falla AA normal y pasa grande", () => {
    expect(cumpleAA("#777777", "#ffffff")).toBe(false);
    expect(cumpleAA("#777777", "#ffffff", true)).toBe(true);
  });

  it("rechaza hex inválido", () => {
    expect(() => luminancia("zzz")).toThrow();
    expect(() => luminancia("c9ee85")).toThrow();
    expect(() => luminancia("#fff")).toThrow();
    expect(() => contraste("#gg0000", "#ffffff")).toThrow();
  });
});
