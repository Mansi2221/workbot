import { config } from "@/lib/config";

const startedAt = Date.now();

export function GET() {
  const now = Date.now();

  return Response.json({
    status: "ok",
    timestamp: new Date(now).toISOString(),
    uptime: Math.floor((now - startedAt) / 1000),
    commit: config.commitSha,
    environment: config.environment,
    region: config.region,
    node: config.nodeVersion,
  });
}
