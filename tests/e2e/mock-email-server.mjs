// Minimal stand-in for the Resend API used by the e2e tests. Records received emails.
import http from "node:http";
export function startMockEmailServer(port = 4010) {
  const received = [];
  const server = http.createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      received.push({ auth: req.headers.authorization, body: JSON.parse(body || "{}") });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ id: `mock_${received.length}` }));
    });
  });
  return new Promise((resolve) => server.listen(port, () => resolve({ server, received })));
}
