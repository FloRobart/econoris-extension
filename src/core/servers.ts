import { CONFIG } from '../config/config';
import { ext } from './browser';
import { toOriginPattern } from './server-url';
import { StorageService } from './storage';

/* Addresses of the two APIs, without "/" at the end */
export interface Servers {
  /* FlorAccess, which signs the users in */
  authApiUrl: string;
  /* Econoris, which holds their data */
  dataApiUrl: string;
}

/**
 * The servers used by the extension: the default ones, or those chosen by the user in the options
 * page, for example a self-hosted Econoris.
 */
export class ServersService {
  static async getServers(): Promise<Servers> {
    return (await ServersService.getCustomServers()) ?? CONFIG.DEFAULT_SERVERS;
  }

  static async isUsingCustomServers(): Promise<boolean> {
    return (await ServersService.getCustomServers()) !== null;
  }

  /**
   * Uses other servers from now on. The browser must already give access to them.
   */
  static async useServers(servers: Servers): Promise<void> {
    const previousServers = await ServersService.getServers();
    if (areSameServers(servers, previousServers)) return;

    await ServersService.forgetServerData();

    /* Only a choice of the user is stored: without one, an update of the extension can change the default servers */
    if (areSameServers(servers, CONFIG.DEFAULT_SERVERS)) {
      await ext.storage.local.remove(CONFIG.CUSTOM_SERVERS_STORAGE_KEY);
    } else {
      await ext.storage.local.set({ [CONFIG.CUSTOM_SERVERS_STORAGE_KEY]: servers });
    }

    await ServersService.removeUnusedAccess(previousServers, servers);
  }

  /**
   * The sites that the browser must let the extension reach to use these servers.
   */
  static getRequiredOrigins(servers: Servers): string[] {
    const urls = [servers.authApiUrl, servers.dataApiUrl];

    /* The session of the web application comes from the default servers: the other ones do not know it */
    if (areSameServers(servers, CONFIG.DEFAULT_SERVERS)) urls.push(CONFIG.WEB_APP_URL);

    return urls.map(toOriginPattern);
  }

  private static async getCustomServers(): Promise<Servers | null> {
    const data = await ext.storage.local.get(CONFIG.CUSTOM_SERVERS_STORAGE_KEY);
    const servers = data[CONFIG.CUSTOM_SERVERS_STORAGE_KEY] as Partial<Servers> | undefined;

    const isValid = typeof servers?.authApiUrl === 'string' && typeof servers?.dataApiUrl === 'string';
    return isValid ? servers as Servers : null;
  }

  /**
   * The session and the categories belong to the current servers. Removed before the servers change:
   * a token must never be sent to a server that did not issue it.
   */
  private static async forgetServerData(): Promise<void> {
    await StorageService.logout();
    await StorageService.clearPendingLogin();
    await ext.storage.local.remove(CONFIG.CATEGORIES_CACHE_STORAGE_KEY);
  }

  /* The access to the default servers comes with the extension: the browser refuses to remove it */
  private static async removeUnusedAccess(previousServers: Servers, servers: Servers): Promise<void> {
    const usedOrigins = [
      ...ServersService.getRequiredOrigins(servers),
      ...ServersService.getRequiredOrigins(CONFIG.DEFAULT_SERVERS)
    ];
    const unusedOrigins = ServersService.getRequiredOrigins(previousServers)
      .filter(origin => !usedOrigins.includes(origin));

    if (unusedOrigins.length > 0) {
      await ext.permissions.remove({ origins: unusedOrigins });
    }
  }
}

export function areSameServers(first: Servers, second: Servers): boolean {
  return first.authApiUrl === second.authApiUrl && first.dataApiUrl === second.dataApiUrl;
}
