import type { Metadata } from "next";
import SiteLayout from "@/app/(site)/layout";
import NotFoundSite from "@/app/(site)/not-found";

export const metadata: Metadata = { title: "Página não encontrada" };

/**
 * 404 de URL sem rota. O Next só entrega o (site)/not-found.tsx quando uma
 * página do grupo chama notFound(); endereço que não casa com rota nenhuma cai
 * aqui, fora do grupo e sem o layout dele. Por isso este arquivo monta a casca
 * do site em volta do mesmo conteúdo: o visitante vê um 404 só, com cabeçalho e
 * rodapé, venha ele de um artigo que não existe ou de um endereço errado (#186).
 */
export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundSite />
    </SiteLayout>
  );
}
