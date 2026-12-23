"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./globals.css";

/**
 * Último recurso: erro no layout raiz derruba a casca inteira e o Next troca o
 * layout por este arquivo, que por isso traz o próprio <html>, <body> e o CSS.
 * Não usa cabeçalho nem provedor de idioma (só pt-BR). Componente de cliente não
 * exporta metadata, então o título vai no <title>. Só vale em produção; em
 * desenvolvimento o overlay de erro do Next aparece no lugar.
 */
export default function GlobalError({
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
    <html lang="pt-BR">
      <body className="bg-site-bg text-site-fg">
        <title>Algo deu errado</title>
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 px-6 py-16">
          <p className="site-label">500</p>
          <h1 className="text-3xl font-bold tracking-tight">Algo deu errado</h1>
          <p className="text-site-fg2">
            Um erro inesperado aconteceu. Você pode tentar de novo ou voltar ao início.
          </p>
          <div className="flex gap-5">
            <button
              type="button"
              onClick={reset}
              className="w-fit underline transition-colors hover:text-site-acc"
            >
              Tentar de novo
            </button>
            <Link href="/" className="w-fit underline transition-colors hover:text-site-acc">
              Voltar ao início
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
