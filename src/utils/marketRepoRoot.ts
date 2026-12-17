import * as fs from "fs";
import * as path from "path";
import { TemplateDirectories } from "../templates/types";

const templateDirectoryNames: string[] = Object.values(TemplateDirectories);

/**
 * Finds the Silverfin market repo root for a template file by walking up
 * until a directory containing template type folders is found.
 * A template type folder itself is never the root, so a template whose
 * handle matches a folder name (e.g. reconciliation_texts/export_files)
 * still resolves to the market repo.
 */
export function findMarketRepoRoot(filePath: string): string | null {
  let current = path.dirname(filePath);

  while (current !== path.dirname(current)) {
    const isTemplateDirectory = templateDirectoryNames.includes(
      path.basename(current),
    );
    const hasReconciliationTexts = fs.existsSync(
      path.join(current, "reconciliation_texts"),
    );
    const hasExportFiles = fs.existsSync(path.join(current, "export_files"));
    const hasAccountTemplates = fs.existsSync(
      path.join(current, "account_templates"),
    );

    if (
      !isTemplateDirectory &&
      (hasReconciliationTexts || hasExportFiles || hasAccountTemplates)
    ) {
      return current;
    }

    current = path.dirname(current);
  }

  return null;
}
