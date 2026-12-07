"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert">
      <p>{error.message || "No se pudo cargar el catálogo"}</p>
      <button type="button" onClick={reset}>
        Reintentar
      </button>
    </div>
  );
}
