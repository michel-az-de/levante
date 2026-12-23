import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import GlobalError from "@/app/global-error";

describe("global-error", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("explica o erro com acento e oferece nova tentativa e volta ao início", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const tentarDeNovo = vi.fn();

    // O arquivo traz o próprio <html>: o React o monta no documento, não no contêiner.
    render(<GlobalError error={new Error("x")} unstable_retry={tentarDeNovo} />, { container: document });

    expect(screen.getByRole("heading", { name: "Algo deu errado" })).toBeTruthy();
    expect(screen.getByText(/Você pode tentar de novo ou voltar ao início\./)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Voltar ao início" }).getAttribute("href")).toBe("/");
    expect(document.documentElement.getAttribute("lang")).toBe("pt-BR");

    fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));

    expect(tentarDeNovo).toHaveBeenCalledTimes(1);
    // ~1 s isolado; numa rodada cheia com a máquina carregada estourou os 5 s padrão.
  }, 15_000);
});
