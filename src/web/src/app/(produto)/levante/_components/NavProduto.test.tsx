import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { NavProduto } from "@/app/(produto)/levante/_components/NavProduto";
import { IdiomaProvider } from "@/lib/i18n/IdiomaProvider";
import { produto } from "@/lib/produto";

describe("NavProduto", () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    document.documentElement.removeAttribute("data-idioma");
  });

  it("leva o CTA ao quickstart e nunca ao login do admin", () => {
    render(
      <IdiomaProvider>
        <NavProduto />
      </IdiomaProvider>,
    );

    const cta = screen.getByRole("link", { name: /começar|get started/i });

    expect(cta.getAttribute("href")).toBe(produto.urlDocs);
    expect(cta.getAttribute("target")).toBe("_blank");
    expect(cta.getAttribute("rel")).toContain("noopener");
    expect(document.querySelector('a[href="/admin/login"]')).toBeNull();
  });
});
