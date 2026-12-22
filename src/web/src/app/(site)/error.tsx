"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Idioma } from "@/components/Idioma";

/**
 * 500 gracioso dentro do grupo (site): herda cabecalho, rodape e tema. O erro e
 * logado no stdout do container -> coletado pelo Loki (D1). Fora do grupo vale
 * o app/error.tsx, autocontido.
 */
export default function ErroSite({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col justify-center gap-4 px-6 py-16">
      <p className="site-label">500</p>
      <h1 className="text-3xl font-bold tracking-tight">
        <Idioma pt="Algo deu errado" en="Something went wrong" />
      </h1>
      <p className="text-site-fg2">
        <Idioma
          pt="Um erro inesperado aconteceu. Você pode tentar de novo ou voltar ao início."
          en="An unexpected error happened. You can try again or go back home."
        />
      </p>
      <div className="flex gap-5">
        <button
          type="button"
          onClick={reset}
          className="w-fit underline transition-colors hover:text-site-acc"
        >
          <Idioma pt="Tentar de novo" en="Try again" />
        </button>
        <Link href="/" className="w-fit underline transition-colors hover:text-site-acc">
          <Idioma pt="Voltar ao início" en="Back home" />
        </Link>
      </div>
    </div>
  );
}
