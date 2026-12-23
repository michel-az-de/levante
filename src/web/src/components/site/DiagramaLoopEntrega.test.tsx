import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DiagramaLoopEntrega } from "@/components/site/DiagramaLoopEntrega";

describe("DiagramaLoopEntrega", () => {
  afterEach(cleanup);

  it("nomeia o diagrama com acento para quem usa leitor de tela", () => {
    render(<DiagramaLoopEntrega />);

    expect(
      screen.getByRole("img", {
        name: "Loop de entrega: arquiteto, plano, revisão adversarial, código, prova em runtime, entrega",
      }),
    ).toBeTruthy();
  });
});
