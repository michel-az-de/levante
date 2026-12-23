import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Header } from "@/components/site/Header";
import { IdiomaProvider } from "@/lib/i18n/IdiomaProvider";

// A primeira getByRole do arquivo é fria (até ~1,4 s medido) e são várias por caso: folga para a carga.
vi.setConfig({ testTimeout: 15_000 });

const rota = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({
  usePathname: () => rota.pathname,
  useRouter: () => ({ push: vi.fn() }),
}));

// Cada item aparece em pt e en juntos: o nome do link casa por regex.
const SECOES = [
  [/consultoria/i, "consultoria"],
  [/o que faço/i, "capacidades"],
  [/código/i, "github"],
  [/experiência/i, "experiencia"],
  [/falar comigo/i, "contato"],
] as const;

function renderizar(pathname: string) {
  rota.pathname = pathname;
  render(
    <IdiomaProvider>
      <Header />
    </IdiomaProvider>,
  );
}

describe("Header: links de seção", () => {
  beforeEach(() => {
    // O jsdom não implementa matchMedia e o CTA magnético consulta.
    window.matchMedia = ((query: string) => ({ matches: false, media: query })) as never;
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    document.documentElement.removeAttribute("data-idioma");
  });

  it.each(SECOES)("na home, %s fica na própria página (#%s)", (nome, secao) => {
    renderizar("/");

    expect(screen.getByRole("link", { name: nome }).getAttribute("href")).toBe(`#${secao}`);
  });

  it.each(["/artigos", "/sobre", "/newsletter", "/pagina-inexistente"])(
    "em %s, os links voltam à home já na seção",
    (pathname) => {
      renderizar(pathname);

      for (const [nome, secao] of SECOES) {
        expect(screen.getByRole("link", { name: nome }).getAttribute("href")).toBe(`/#${secao}`);
      }
    },
  );
});
