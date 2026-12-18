import { createServer, type Server } from "node:http";
import { demo, habitableZone } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 14450;
export function createApp(): Server {
  return createServer((req, res) => {
    const send = (code: number, body: string, ct = "application/json"): void => {
      res.writeHead(code, { "Content-Type": ct }); res.end(body);
    };
    const url = (req.url ?? "/").split("?")[0];
    if (req.method === "GET" && url === "/") return send(200, PAGE, "text/html; charset=utf-8");
    if (req.method === "GET" && url === "/api/health")
      return send(200, JSON.stringify({ ok: true, agente: "ara1445", porta: PORT }));
    if (req.method === "GET" && url === "/api/demo") return send(200, JSON.stringify(demo()));
    if (req.method === "POST" && url === "/api/hz") {
      let data = "";
      req.on("data", (c) => { data += c; });
      req.on("end", () => {
        try { send(200, JSON.stringify(habitableZone(JSON.parse(data || "{}")))); }
        catch (e) { send(400, JSON.stringify({ error: String((e as Error).message ?? e) })); }
      });
      return;
    }
    send(404, JSON.stringify({ error: "not found" }));
  });
}
export function serve(): void {
  createApp().listen(PORT, "127.0.0.1", () =>
    console.log(`ARA 1445 Habitable Zone Calculator at http://127.0.0.1:${PORT}`));
}
