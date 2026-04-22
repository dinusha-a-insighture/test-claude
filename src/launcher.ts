import { spawn } from "node:child_process";
import path from "node:path";

const nodeExe = process.execPath;
const childEntry = path.join(__dirname, "app.js");

const child = spawn(nodeExe, [childEntry], {
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env }
});

let announced = false;

child.stdout.setEncoding("utf8");
child.stdout.on("data", (chunk: string) => {
  process.stdout.write(chunk);

  if (!announced && chunk.includes("READY")) {
    announced = true;
    console.log("Server has started");
  }
});

child.stderr.setEncoding("utf8");
child.stderr.on("data", (chunk: string) => {
  process.stderr.write(chunk);
});

child.on("exit", (code, signal) => {
  if (!announced) {
    console.error("Server failed to start");
  }
  console.log(`Child process exited (code=${code ?? "null"}, signal=${signal ?? "null"})`);
  process.exitCode = code ?? 1;
});

