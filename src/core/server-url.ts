/**
 * Validation of the server addresses typed by the user, with the rules and the messages of the
 * Econoris application.
 *
 * Only https is accepted: the requests carry the session (JWT) and financial data.
 */

/**
 * The address in the form stored and used by the extension: without the spaces around it nor the
 * slashes at its end, so that `${url}/users` gives a valid address.
 */
export function normalizeServerUrl(typedUrl: string): string {
  return typedUrl.trim().replace(/\/+$/, '');
}

/**
 * Finds why an address cannot be used as a server.
 * @returns A message for the user, or null when the address is valid
 */
export function findServerUrlError(typedUrl: string): string | null {
  const normalizedUrl = normalizeServerUrl(typedUrl);
  if (!normalizedUrl) return 'Adresse obligatoire';

  const url = parseUrl(normalizedUrl);
  if (!url?.hostname) return 'Adresse invalide, par exemple https://api.example.com';
  if (url.protocol !== 'https:') return "L'adresse doit commencer par https://";

  /* The requests add their path after the address: a query or a fragment would end up in the middle */
  if (/[?#]/.test(normalizedUrl)) return "L'adresse ne doit contenir ni « ? » ni « # »";
  if (url.username || url.password) return "L'adresse ne doit pas contenir d'identifiant";

  return null;
}

/**
 * The pattern of the permission that gives access to a server. Without the port: Firefox refuses it
 * in a pattern, and a pattern without port covers them all.
 */
export function toOriginPattern(serverUrl: string): string {
  return `https://${new URL(serverUrl).hostname}/*`;
}

function parseUrl(url: string): URL | null {
  try {
    return new URL(url);
  } catch {
    return null;
  }
}
