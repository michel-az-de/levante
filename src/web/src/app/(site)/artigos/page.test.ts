import { describe, expect, it } from "vitest";
import { metadata } from "./page";

describe("metadata de /artigos", () => {
  it("descreve a lista com acento", () => {
    expect(metadata.description).toBe("Artigos técnicos publicados no Levante.");
  });
});
