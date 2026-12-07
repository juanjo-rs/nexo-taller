"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CLAVE_MISION } from "@/lib/misionGuardada";

function hrefSala(): string {
  try {
    const n = Number(localStorage.getItem(CLAVE_MISION));
    if (Number.isInteger(n) && n > 0) return `/formacion?id=${n}`;
  } catch {
    /* ignore */
  }
  return "/formacion";
}

export function EnlaceSalaMando() {
  const [href, setHref] = useState("/formacion");

  useEffect(() => {
    setHref(hrefSala());
  }, []);

  return (
    <Link href={href} onClick={() => setHref(hrefSala())}>
      Sala de mando <b>0</b>
    </Link>
  );
}
