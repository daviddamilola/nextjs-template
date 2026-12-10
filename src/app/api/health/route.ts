import { connection } from "next/server";

/**
 * Readiness probe for Railway, Render, Docker and friends.
 *
 * Under Cache Components a GET handler is prerendered unless it touches
 * request-time data. `connection()` waits for a real request, which keeps the
 * uptime and timestamp live instead of frozen at build time.
 */
export async function GET() {
  await connection();

  return Response.json(
    { status: "ok", uptime: process.uptime(), timestamp: new Date().toISOString() },
    { headers: { "cache-control": "no-store" } },
  );
}
