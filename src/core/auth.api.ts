import { createApiClient } from './http';
import { ServersService } from './servers';

/* API d'authentification FlorAccess */
export const AuthApiClient = createApiClient(async () => (await ServersService.getServers()).authApiUrl);
