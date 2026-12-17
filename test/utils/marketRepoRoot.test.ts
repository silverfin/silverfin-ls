import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { findMarketRepoRoot } from "../../src/utils/marketRepoRoot";

const fixturesPath = path.resolve(__dirname, "../../fixtures/market-repo");

describe("findMarketRepoRoot", () => {
  it("finds market repo root from a main template file", () => {
    const filePath = path.join(
      fixturesPath,
      "reconciliation_texts/reconciliation_text_1/main.liquid",
    );

    expect(findMarketRepoRoot(filePath)).toBe(fixturesPath);
  });

  it("finds market repo root from a text part", () => {
    const filePath = path.join(
      fixturesPath,
      "export_files/export_1/text_parts/part_1.liquid",
    );

    expect(findMarketRepoRoot(filePath)).toBe(fixturesPath);
  });

  it("finds market repo root from a shared part", () => {
    const filePath = path.join(
      fixturesPath,
      "shared_parts/shared_part_1/shared_part_1.liquid",
    );

    expect(findMarketRepoRoot(filePath)).toBe(fixturesPath);
  });

  it.each(["reconciliation_texts", "export_files", "account_templates"])(
    "finds a market repo root that only has %s",
    (templateFolder) => {
      const tmpDir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "silverfin-ls-")),
      );
      try {
        const templateDir = path.join(tmpDir, templateFolder, "handle_1");
        fs.mkdirSync(templateDir, { recursive: true });

        expect(findMarketRepoRoot(path.join(templateDir, "main.liquid"))).toBe(
          tmpDir,
        );
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    },
  );

  it.each([
    "reconciliation_texts/export_files/main.liquid",
    "export_files/account_templates/text_parts/part_1.liquid",
    "shared_parts/reconciliation_texts/reconciliation_texts.liquid",
  ])("does not stop at a template named like a template folder: %s", (file) => {
    const tmpDir = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "silverfin-ls-")),
    );
    try {
      const filePath = path.join(tmpDir, file);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.mkdirSync(path.join(tmpDir, "reconciliation_texts"), {
        recursive: true,
      });

      expect(findMarketRepoRoot(filePath)).toBe(tmpDir);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it("returns null for files outside a market repo", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "silverfin-ls-"));
    try {
      expect(findMarketRepoRoot(path.join(tmpDir, "file.liquid"))).toBeNull();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
