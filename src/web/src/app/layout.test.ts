import { describe, expect, it } from "vitest";
import { site } from "@/lib/site";
import { dynamic, metadata } from "./layout";

describe("RootLayout", () => {
  // Vira o <meta name="description"> de toda página sem descrição própria, inclusive a home.
  it("publica a descrição do site com acento no metadata", () => {
    expect(metadata.description).toBe(site.descricao);
    expect(metadata.description).toContain("portfólio técnico");
  });

  // Pagina pre-renderizada no build assaria o fallback localhost no canonical e no OG (#177).
  it("renderiza todas as rotas no request para ler o SITE_URL do container", () => {
    expect(dynamic).toBe("force-dynamic");
  });
});
