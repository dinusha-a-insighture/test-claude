import http from "node:http";

const port = Number(process.env.PORT ?? 3000);

const server = http.createServer((_req, res) => {
  res.statusCode = 200;
  res.setHeader("content-type", "text/plain; charset=utf-8");
  res.end("hello from app\n");
});

server.listen(port, () => {
  // Launcher watches for this exact line to know we're ready.
  process.stdout.write(`READY port=${port}\n`);
});

