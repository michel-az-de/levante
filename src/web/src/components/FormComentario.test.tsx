import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FormComentario } from "@/components/FormComentario";

describe("FormComentario", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("envia autor/texto/slug (+ honeypot) e mostra aviso de moderação no 202", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 202 }));
    vi.stubGlobal("fetch", fetchMock);

    render(<FormComentario artigoId="a1" artigoSlug="meu-artigo" />);

    fireEvent.change(screen.getByLabelText("Seu nome"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Comentário"), { target: { value: "Otimo!" } });
    fireEvent.click(screen.getByRole("button", { name: "Comentar" }));

    await waitFor(() => expect(screen.getByText(/aprovado na moderação/i)).toBeTruthy());

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/publico/artigos/a1/comentarios");
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body as string)).toEqual({
      artigoSlug: "meu-artigo",
      autor: "Ana",
      texto: "Otimo!",
      armadilha: "",
    });
  });

  it("em 400 mostra erro e nao a mensagem de sucesso", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 400 })));

    render(<FormComentario artigoId="a1" artigoSlug="meu-artigo" />);
    fireEvent.change(screen.getByLabelText("Seu nome"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Comentário"), { target: { value: "x" } });
    fireEvent.click(screen.getByRole("button", { name: "Comentar" }));

    await waitFor(() => expect(screen.getByText(/Verifique o nome/i)).toBeTruthy());
    expect(screen.queryByText(/aprovado na moderação/i)).toBeNull();
  });

  it("em erro do servidor pede para tentar de novo, com acento", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 500 })));

    render(<FormComentario artigoId="a1" artigoSlug="meu-artigo" />);
    fireEvent.change(screen.getByLabelText("Seu nome"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Comentário"), { target: { value: "x" } });
    fireEvent.click(screen.getByRole("button", { name: "Comentar" }));

    await waitFor(() => expect(screen.getByText("Não foi possível enviar. Tente novamente.")).toBeTruthy());
  });

  it("sem rede mostra a falha de conexão, com acento", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("rede")));

    render(<FormComentario artigoId="a1" artigoSlug="meu-artigo" />);
    fireEvent.change(screen.getByLabelText("Seu nome"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Comentário"), { target: { value: "x" } });
    fireEvent.click(screen.getByRole("button", { name: "Comentar" }));

    await waitFor(() => expect(screen.getByText("Falha de conexão. Tente novamente.")).toBeTruthy());
  });

  it("rotula o campo de texto e o honeypot em português com acento", () => {
    render(<FormComentario artigoId="a1" artigoSlug="meu-artigo" />);

    expect(screen.getByPlaceholderText("Escreva um comentário")).toBeTruthy();
    expect(screen.getByLabelText(/Não preencha este campo/)).toBeTruthy();
  });

});
