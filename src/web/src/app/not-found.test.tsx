import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { metadata } from "@/app/not-found";

// A casca real traz as fontes do next/font, que não roda no vitest.
vi.mock("@/app/(site)/layout", () => ({
  default: ({ children }: { children: ReactNode }) => children,
}));

describe("404 de URL sem rota", () => {
  it("tem título próprio, com acento", () => {
    expect(metadata.title).toBe("Página não encontrada");
  });
});
