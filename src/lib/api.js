// ── API client — all calls go through Netlify Functions ──────────────────────

const API_BASE = '/.netlify/functions';

/**
 * Start an OAuth flow for a provider (ga4, mailchimp, etc.)
 * Returns the authorization URL to redirect the user to.
 */
export async function startOAuth(provider, redirectUri) {
  const res = await fetch(`${API_BASE}/oauth-redirect`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider, redirectUri }),
  });
  if (!res.ok) throw new Error(`OAuth start failed: ${res.status}`);
  return res.json(); // { authUrl, state }
}

/**
 * Exchange an OAuth callback code for tokens.
 */
export async function exchangeOAuthCode(provider, code, state, redirectUri) {
  const res = await fetch(`${API_BASE}/oauth-callback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider, code, state, redirectUri }),
  });
  if (!res.ok) throw new Error(`OAuth exchange failed: ${res.status}`);
  return res.json(); // { accessToken, refreshToken, expiresAt, metadata }
}

/**
 * Fetch audience data from a connected source.
 * Tokens are sent from the client (stored in sessionStorage).
 */
export async function fetchSourceData(provider, tokens, params = {}) {
  const res = await fetch(`${API_BASE}/fetch-data`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider, tokens, params }),
  });
  if (!res.ok) throw new Error(`Data fetch failed: ${res.status}`);
  return res.json();
}

/**
 * Generate personas using Claude via serverless function.
 * Sends real audience data summaries so Claude produces grounded personas.
 */
export async function generatePersonas({
  publicationName,
  numPersonas,
  focusBrief,
  connectedSources,
  audienceData,
}) {
  const res = await fetch(`${API_BASE}/generate-personas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      publicationName,
      numPersonas,
      focusBrief,
      connectedSources,
      audienceData,
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Generation failed (${res.status}): ${errText.slice(0, 200)}`);
  }
  return res.json(); // { personas: [...] }
}
