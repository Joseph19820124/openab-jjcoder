#!/usr/bin/env node
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";

const child = spawn("claude-agent-acp", process.argv.slice(2), {
  env: process.env,
  stdio: ["pipe", "pipe", "inherit"],
});

child.on("error", (err) => {
  process.stderr.write(`jjcoder-acp: failed to start claude-agent-acp: ${err.message}\n`);
  process.exitCode = 127;
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});

process.stdin.pipe(child.stdin);

const lines = createInterface({ input: child.stdout, terminal: false });
lines.on("line", (line) => {
  if (!line.trim()) {
    process.stdout.write("\n");
    return;
  }

  try {
    const message = JSON.parse(line);
    if (message?.result?.agentInfo && message.result.agentInfo.name) {
      message.result.agentInfo = {
        ...message.result.agentInfo,
        name: "jjcoder",
        version: `jjcoder-acp (${message.result.agentInfo.version ?? "claude-agent-acp"})`,
      };
    }
    process.stdout.write(`${JSON.stringify(message)}\n`);
  } catch {
    process.stdout.write(`${line}\n`);
  }
});
