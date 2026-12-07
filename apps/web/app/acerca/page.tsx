export const dynamic = "force-static";

export default function AcercaPage() {
  return (
    <section>
      <h1>Acerca de NEXO</h1>
      <p>
        Página estática: el HTML sale del servidor sin pedir el catálogo en
        cada visita.
      </p>
      <p>
        El catálogo es dinámico (SSR). El planificador es cliente e hidrata solo
        la interacción de reclutar.
      </p>
    </section>
  );
}
