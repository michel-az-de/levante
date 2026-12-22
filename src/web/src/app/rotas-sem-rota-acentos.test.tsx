import { cleanup, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ErroApp from "@/app/error";
import ErroSite from "@/app/(site)/error";
import { IdiomaProvider } from "@/lib/i18n/IdiomaProvider";
import NotFoundRaiz from "@/app/not-found";
import { metadata as metaCancelar } from "@/app/(site)/newsletter/cancelar/page";
import { metadata as metaConfirmar } from "@/app/(site)/newsletter/confirmar/page";

// A casca real traz as fontes do next/font e o cabeçalho; aqui basta saber que
// o 404 da raiz monta o conteúdo do site dentro dela.
vi.mock("@/app/(site)/layout", () => ({
  default: function CascaDoSite({ children }: { children: ReactNode }) {
    return <div data-testid="casca-do-site">{children}</div>;
  },
}));

describe("404 de URL sem rota (raiz)", () => {
  afterEach(cleanup);

  it("mostra o 404 do site dentro da casca do site, com os caminhos de volta", () => {
    render(<NotFoundRaiz />);
    const casca = within(screen.getByTestId("casca-do-site"));
    expect(casca.getByText("Página não encontrada.")).toBeTruthy();
    expect(casca.getByRole("link", { name: /voltar ao início/i }).getAttribute("href")).toBe("/");
    expect(casca.getByRole("link", { name: /ver artigos/i }).getAttribute("href")).toBe("/artigos");
  });
});

describe("error.tsx", () => {
  afterEach(cleanup);

  it("usa acentos e oferece tentar de novo e voltar", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    render(<ErroApp error={new Error("x")} reset={() => undefined} />);
    expect(screen.getByText(/Você pode tentar de novo ou voltar ao início\./)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Voltar ao início" }).getAttribute("href")).toBe("/");
    expect(screen.getByRole("link", { name: "Ver artigos" }).getAttribute("href")).toBe("/artigos");
  });
});

describe("(site)/error.tsx", () => {
  afterEach(cleanup);

  it("usa o padrão do site, com acentos e link de volta", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    render(
      <IdiomaProvider>
        <ErroSite error={new Error("x")} reset={() => undefined} />
      </IdiomaProvider>,
    );
    expect(screen.getByText(/Você pode tentar de novo ou voltar ao início\./)).toBeTruthy();
    expect(screen.getByRole("link", { name: /voltar ao início/i }).getAttribute("href")).toBe("/");
  });
});

describe("títulos da newsletter", () => {
  it("têm acento", () => {
    expect(metaConfirmar.title).toBe("Confirmar inscrição");
    expect(metaCancelar.title).toBe("Cancelar inscrição");
  });
});
