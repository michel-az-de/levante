// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { describe, expect, it } from "vitest";

// Palavras que em português levam acento e que não existem em inglês nem servem de
// chave de API. Só vale para texto que a pessoa lê: nunca para identificador ou rota.
const SEM_ACENTO =
  /\b(nao|sao|ja|voce|possivel|invalid[ao]s?|conexao|moderacao|comentarios?|reacao|reacoes|solucoes|tecnic[ao]s?|publicacoes|revisao|codigo|conteudo|italico|titulo|descricao|pagina|paginas|inscricao|confirmacao|botao|secao|sessao|numero|proximo|historico|experiencia|ate(?= \d))\b/i;
const ATRIBUTOS_VISIVEIS = new Set(["aria-label", "placeholder", "title", "alt", "label"]);
const RAIZ = fileURLToPath(new URL("..", import.meta.url));

function listar(pasta: string): string[] {
  return readdirSync(pasta, { withFileTypes: true }).flatMap((entrada) =>
    entrada.isDirectory() ? listar(join(pasta, entrada.name)) : [join(pasta, entrada.name)],
  );
}

function arquivosFonte(): string[] {
  return listar(RAIZ)
    .map((caminho) => relative(RAIZ, caminho).replaceAll("\\", "/"))
    .filter((arquivo) => /\.tsx?$/.test(arquivo) && !/\.test\.tsx?$/.test(arquivo))
    .filter((arquivo) => arquivo !== "types/api.ts");
}

/** Texto que chega à tela: JSX, atributos de acessibilidade e frases em string. */
function textosVisiveis(arquivo: string): { linha: number; texto: string }[] {
  const codigo = readFileSync(join(RAIZ, arquivo), "utf8");
  const tipo = arquivo.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const origem = ts.createSourceFile(arquivo, codigo, ts.ScriptTarget.Latest, true, tipo);
  const achados: { linha: number; texto: string }[] = [];

  function visitar(no: ts.Node): void {
    if (ts.isImportDeclaration(no) || ts.isExportDeclaration(no)) {
      return;
    }
    const literal =
      ts.isStringLiteral(no) ||
      ts.isNoSubstitutionTemplateLiteral(no) ||
      ts.isTemplateHead(no) ||
      ts.isTemplateMiddle(no) ||
      ts.isTemplateTail(no);
    if (ts.isJsxText(no) || literal) {
      const texto = no.text.replace(/\s+/g, " ").trim();
      const atributo = ts.isJsxAttribute(no.parent) && ATRIBUTOS_VISIVEIS.has(no.parent.name.getText());
      const frase = ts.isJsxText(no) || atributo || /\s/.test(texto);
      if (frase && SEM_ACENTO.test(texto)) {
        achados.push({ linha: origem.getLineAndCharacterOfPosition(no.getStart()).line + 1, texto });
      }
    }
    ts.forEachChild(no, visitar);
  }

  visitar(origem);
  return achados;
}

describe("texto visível em português", () => {
  it("não deixa palavra sem acento em JSX, atributos e frases de src", () => {
    const achados = arquivosFonte().flatMap((arquivo) =>
      textosVisiveis(arquivo).map(({ linha, texto }) => `${arquivo}:${linha} ${texto}`),
    );

    // Só o que a pessoa lê: identificador (chave de API, enum, rota) nunca leva acento.
    expect(achados, "texto visível sem acento").toEqual([]);
  }, 30_000);
});
