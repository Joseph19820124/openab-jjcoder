# JJ Coder

JJ Coder is an OpenAB agent profile with a GG Coder-like entrypoint and a Claude-only backend. It does not call GG Coder RPC or any alternate provider path.

Runtime path:

```text
OpenAB UI/chat surface -> jjcoder-acp -> claude-agent-acp -> Claude Code
```

## Docker Image

```bash
docker build -f Dockerfile.jjcoder -t openab-jjcoder:latest .
```

The image installs `@agentclientprotocol/claude-agent-acp` and `@anthropic-ai/claude-code` globally, then exposes `jjcoder-acp` as the configured ACP command.

## Helm Install

```bash
helm install openab openab/openab \
  --set agents.kiro.enabled=false \
  --set agents.jjcoder.discord.enabled=true \
  --set agents.jjcoder.discord.botToken="$DISCORD_BOT_TOKEN" \
  --set-string 'agents.jjcoder.discord.allowedChannels[0]=YOUR_CHANNEL_ID' \
  --set agents.jjcoder.image=ghcr.io/joseph19820124/openab-jjcoder:latest \
  --set agents.jjcoder.command=jjcoder-acp \
  --set agents.jjcoder.workingDir=/home/node
```

## Manual config.toml

```toml
[agent]
command = "jjcoder-acp"
args = []
working_dir = "/home/node"
```

## Authentication

Use Claude subscription OAuth through Claude Code:

```bash
kubectl exec -it deployment/<release>-jjcoder -- claude auth login
```

After authenticating, restart the deployment:

```bash
kubectl rollout restart deployment/<release>-jjcoder
```
