import { statSync } from "node:fs";
import { join } from "node:path";

/** The size of a file in `public/`, such as "112 kB". Only for use at build time. */
export function getPublicFileSize(path: string): string {
  return `${Math.round(statSync(join("public", path)).size / 1000)} kB`;
}
