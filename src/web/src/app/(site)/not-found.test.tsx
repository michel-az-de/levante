import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import NotFoundSite from "@/app/(site)/not-found";
import { IdiomaProvider } from "@/lib/i18n/IdiomaProvider";

describe("NotFoundSite", () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    document.documentElement.removeAttribute("data-idioma");
  });

  it("mostra o aviso e os caminhos de volta", () => {
    render(
      <IdiomaProvider>
        <NotFoundSite />
      </IdiomaProvider>,
    );

    const inicio = screen.getByRole("link", { name: /voltar ao início|back home/i });
    const artigos = screen.getByRole("link", { name: /ver artigos|browse articles/i });

    expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
    expect(inicio.getAttribute("href")).toBe("/");
    expect(artigos.getAttribute("href")).toBe("/artigos");
  });
});
