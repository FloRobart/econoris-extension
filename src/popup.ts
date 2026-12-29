import './styles/popup.css';

import { ext } from './core/browser';
import { Router } from './core/router';
import { ServersService } from './core/servers';
import { StorageService } from './core/storage';
import { applySavedTheme, initThemeToggle } from './core/theme';
import { localizeValidation } from './core/validation';
import { AuthService } from './modules/auth/auth.service';
import { AuthView } from './modules/auth/auth.view';
import { OperationsView } from './modules/operations/operations.view';

applySavedTheme();

async function init(): Promise<void> {
  const router = new Router();

  initThemeToggle(document.getElementById('btn-theme') as HTMLButtonElement);
  document.querySelectorAll('form').forEach(localizeValidation);

  const authView = new AuthView(router, () => void refresh());
  const operationsView = new OperationsView({
    onSessionExpired: (message) => {
      void StorageService.clearToken().then(() => authView.show(message));
    },
    onLogout: () => {
      void AuthService.logout();
    }
  });

  async function refresh(): Promise<void> {
    const token = await StorageService.getToken();
    if (token) {
      router.navigate('operation');
      operationsView.show(await AuthService.getCurrentEmail());
    } else {
      await authView.show();
    }
  }

  /* Connexion, déconnexion, ou session récupérée depuis le site Econoris pendant que la popup est ouverte */
  StorageService.onTokenChanged(() => void refresh());

  await checkPermissions();
  await showServers();
  await refresh();
}

/**
 * Tells in the sign-in view which servers are used, when they are not the default ones.
 */
async function showServers(): Promise<void> {
  const { dataApiUrl } = await ServersService.getServers();
  const isCustom = await ServersService.isUsingCustomServers();

  (document.getElementById('custom-server-host') as HTMLElement).textContent = new URL(dataApiUrl).host;
  (document.getElementById('custom-server-hint') as HTMLElement).classList.toggle('hidden', !isCustom);
  (document.getElementById('web-session-hint') as HTMLElement).classList.toggle('hidden', isCustom);

  /* In a tab rather than in the popup, which closes when the browser asks for the access to a server */
  const button = document.getElementById('btn-servers') as HTMLButtonElement;
  button.addEventListener('click', () => {
    void ext.runtime.openOptionsPage().then(() => window.close());
  });
}

async function checkPermissions(): Promise<void> {
  const banner = document.getElementById('permission-banner') as HTMLElement;
  const button = document.getElementById('btn-grant-permissions') as HTMLButtonElement;

  /* Firefox permet à l'utilisateur de retirer ces accès */
  const requiredOrigins = ServersService.getRequiredOrigins(await ServersService.getServers());
  const granted = await ext.permissions.contains({ origins: requiredOrigins });
  banner.classList.toggle('hidden', granted);

  button.addEventListener('click', async () => {
    /* permissions.request doit être appelé directement dans le gestionnaire du clic */
    if (await ext.permissions.request({ origins: requiredOrigins })) {
      banner.classList.add('hidden');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void init());
} else {
  void init();
}
