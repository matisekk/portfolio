import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { isAbsolute, join, relative } from "node:path";

const { tool_input: toolInput } = JSON.parse(readFileSync(0, "utf8"));
const root = process.env.CLAUDE_PROJECT_DIR;
const file = toolInput?.file_path;

if (root && file && /\.(tsx?|jsx?|mjs|css|json|html)$/.test(file)) {
  const path = relative(root, file);

  if (!path.startsWith("..") && !isAbsolute(path)) {
    const oxfmt = join(root, "node_modules/oxfmt/bin/oxfmt");

    execFileSync(process.execPath, [oxfmt, "--no-error-on-unmatched-pattern", path], {
      cwd: root,
      stdio: "inherit",
    });
  }
}
