export const CONFIG = {
  /* Used until the user chooses other servers (see ServersService). Without "/" at the end: the
     endpoints all start with "/" */
  DEFAULT_SERVERS: {
    authApiUrl: 'https://api.floraccess.florobart.fr',
    dataApiUrl: 'https://api.econoris.fr'
  },

  /* Site web Econoris (application Flutter) dont on peut récupérer la session, avec les serveurs par défaut */
  WEB_APP_URL: 'https://app.econoris.fr',

  /* Clés de stockage de l'extension (les trois premières sont dupliquées dans src/content/econoris-sync.ts) */
  TOKEN_STORAGE_KEY: 'econoris_token',
  WEB_SYNC_AFTER_STORAGE_KEY: 'econoris_web_sync_after',
  CUSTOM_SERVERS_STORAGE_KEY: 'econoris_custom_servers',
  PENDING_LOGIN_STORAGE_KEY: 'econoris_pending_login',
  CATEGORIES_CACHE_STORAGE_KEY: 'econoris_categories_cache',
  RECENT_CATEGORIES_STORAGE_KEY: 'econoris_recent_categories',

  /* Durée de validité du token de connexion FlorAccess (TOKEN_EXPIRATION côté serveur) */
  LOGIN_TOKEN_TTL_MS: 30 * 60 * 1000,

  /* The categories change rarely: they are fetched again once a day */
  CATEGORIES_CACHE_TTL_MS: 24 * 60 * 60 * 1000,

  /* Number of categories chosen last, suggested first in the category field */
  RECENT_CATEGORIES_COUNT: 5
} as const;
