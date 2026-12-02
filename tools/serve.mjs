// Servidor estático mínimo para desarrollo local.
// Solo escucha en 127.0.0.1 y no tiene dependencias externas.
// Uso: node tools/serve.mjs [carpeta] [puerto]   (por defecto: . y 5173)
// En este proyecto: npm run serve  (sirve public/, igual que Netlify)

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, relative, resolve, isAbsolute } from "node:path";

const root = resolve(process.argv[2] ?? ".");
const port = Number(process.argv[3] ?? process.env.PORT ?? 5173);
const host = "127.0.0.1";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".woff2": "font/woff2",
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "Cache-Control": "no-store", ...headers });
  res.end(body);
}

const server = createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, "Método no permitido", { Allow: "GET, HEAD" });
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, `http://${host}`).pathname);
  } catch {
    return send(res, 400, "Petición no válida");
  }

  let file = join(root, pathname);
  const rel = relative(root, file);
  if (rel.startsWith("..") || isAbsolute(rel)) return send(res, 403, "Prohibido");

  try {
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    const data = await readFile(file);
    const type = types[extname(file).toLowerCase()] ?? "application/octet-stream";
    send(res, 200, req.method === "HEAD" ? undefined : data, { "Content-Type": type });
  } catch {
    send(res, 404, "No encontrado");
  }
});

server.listen(port, host, () => {
  console.log(`Sirviendo ${root} en http://${host}:${port}/`);
});
