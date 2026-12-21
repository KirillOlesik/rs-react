import { cpSync, mkdirSync, writeFileSync, rmSync } from "node:fs";

rmSync("deploy", { recursive: true, force: true });
mkdirSync("deploy/routing", { recursive: true });
cpSync("dist", "deploy/routing", { recursive: true });
cpSync("dist/index.html", "deploy/routing/404.html");

writeFileSync(
  "deploy/404.html",
  `<!doctype html>
<script>
  sessionStorage.redirect = location.pathname + location.search;
  location.replace('/rs-react/routing/');
</script>`,
);

writeFileSync(
  "deploy/index.html",
  `<!doctype html>
<meta http-equiv="refresh" content="0; url=/rs-react/routing/">`,
);

writeFileSync("deploy/.nojekyll", "");
