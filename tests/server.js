import { spawn } from "node:child_process";

process.loadEnvFile(".env.development");

const url = "http://localhost:3001";

export default async function setup({ provide }) {
  const server = spawn("npx", ["next", "start", "-p", "3001"], {
    detached: true,
    stdio: "ignore",
  });

  for (let attempt = 0; ; attempt++) {
    try {
      await fetch(url);
      break;
    } catch (error) {
      if (attempt === 100) throw error;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }

  provide("url", url);

  return () => process.kill(-server.pid);
}
