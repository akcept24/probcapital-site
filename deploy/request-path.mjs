import { realpathSync, statSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";

// Accept an origin-form HTTP request target and decode its pathname once.
export function parseRequestTarget(target) {
  if (typeof target !== "string" || !target.startsWith("/") ||
      target.startsWith("//") || target.includes("\\") || target.includes("#")) {
    return null;
  }
  try {
    const url = new URL(target, "http://localhost");
    const pathname = decodeURIComponent(url.pathname);
    if (/[\u0000-\u001f\u007f\\]/u.test(pathname) || pathname.startsWith("//")) return null;
    return { url, pathname };
  } catch {
    return null;
  }
}

const isWithin = (root, filename) => {
  const rel = relative(root, filename);
  return rel !== "" && rel !== ".." && !rel.startsWith(".." + sep) && !isAbsolute(rel);
};

export function publicFile(rootDir, pathname) {
  const sections = pathname.split("/").filter(Boolean);
  if (sections.some((x, i) => x.startsWith(".") && !(i === 0 && x === ".well-known"))) {
    return null;
  }
  try {
    const root = realpathSync(rootDir);
    const filename = resolve(root, "." + pathname);
    if (!isWithin(root, filename)) return null;
    const realFilename = realpathSync(filename);
    return isWithin(root, realFilename) && statSync(realFilename).isFile() ? realFilename : null;
  } catch {
    return null;
  }
}
