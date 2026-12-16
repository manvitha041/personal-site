import { execSync } from "node:child_process";
import { rmSync } from "node:fs";
import path from "node:path";
import type { TestProject } from "vitest/node";

declare module "vitest" {
  export interface ProvidedContext {
    outDir: string;
  }
}

/** Builds the static export once; tests read the exported files only. */
export default function setup(project: TestProject) {
  const root = path.resolve(import.meta.dirname, "..");
  // Remove stale output so "exists" checks cannot pass on leftover files.
  rmSync(path.join(root, "out"), { recursive: true, force: true });
  execSync("npm run build", { cwd: root, stdio: "inherit" });
  project.provide("outDir", path.join(root, "out"));
}
