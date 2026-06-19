/**
 * Server-side calls to n8n webhooks (URLs from env).
 */

function analyzeUrl(): string | null {
  return process.env.NEXT_PUBLIC_N8N_ANALYZE_URL ?? null;
}

function postUrl(): string | null {
  return process.env.NEXT_PUBLIC_N8N_POST_URL ?? null;
}

export function getN8nAnalyzeUrl(): string | null {
  return analyzeUrl();
}

export function getN8nPostUrl(): string | null {
  return postUrl();
}

export async function fetchN8nAnalyze(body: unknown): Promise<Response> {
  const url = analyzeUrl();
  if (!url) {
    throw new Error("NEXT_PUBLIC_N8N_ANALYZE_URL is not configured.");
  }
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(120_000),
  });
}

export async function fetchN8nPost(
  body: Record<string, unknown>,
  auth: { access_token: string; linkedin_user_id: string }
): Promise<Response> {
  const url = postUrl();
  if (!url) {
    throw new Error("NEXT_PUBLIC_N8N_POST_URL is not configured.");
  }
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...body, ...auth }),
    signal: AbortSignal.timeout(120_000),
  });
}
