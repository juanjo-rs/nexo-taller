"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { recordarMisionId } from "@/app/acciones/recordarMision";
import { CLAVE_MISION } from "@/lib/misionGuardada";

export function RecordarMision({
  id,
  idEnUrl,
}: {
  id: number;
  idEnUrl: boolean;
}) {
  const router = useRouter();

  useEffect(() => {
    if (idEnUrl) {
      if (!Number.isInteger(id) || id <= 0) return;
      try {
        localStorage.setItem(CLAVE_MISION, String(id));
      } catch {
        /* ignore */
      }
      void recordarMisionId(id);
      return;
    }

    try {
      const guardada = Number(localStorage.getItem(CLAVE_MISION));
      if (Number.isInteger(guardada) && guardada > 0) {
        router.replace(`/formacion?id=${guardada}`);
      }
    } catch {
      /* ignore */
    }
  }, [id, idEnUrl, router]);

  return null;
}
