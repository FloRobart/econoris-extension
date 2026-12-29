import { createApiClient } from './http';
import { ServersService } from './servers';

/* API de données Econoris */
export const DataApiClient = createApiClient(async () => (await ServersService.getServers()).dataApiUrl);
