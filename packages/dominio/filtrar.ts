import type { Heroe } from "./tipos";

export const filtrarHeroes = (heroes: Heroe[], texto: string): Heroe[] => {
  const q = texto.trim().toLocaleLowerCase("es");
  if (!q) return heroes;
  return heroes.filter((heroe) =>
    heroe.nombre.toLocaleLowerCase("es").includes(q),
  );
};
