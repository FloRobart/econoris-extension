import { CONFIG } from '../../config/config';
import { ext } from '../../core/browser';
import { findServerUrlError, normalizeServerUrl } from '../../core/server-url';
import { areSameServers, ServersService, type Servers } from '../../core/servers';
import { StorageService } from '../../core/storage';
import { setBusy, setFeedback } from '../../core/ui';

/**
 * Form of the two server addresses, in the options page.
 */
export class ServersView {
  private form: HTMLFormElement;
  private inputAuthApiUrl: HTMLInputElement;
  private inputDataApiUrl: HTMLInputElement;
  private logoutNotice: HTMLElement;
  private feedback: HTMLElement;
  private btnSave: HTMLButtonElement;
  private btnDefaultServers: HTMLButtonElement;

  private currentServers: Servers = CONFIG.DEFAULT_SERVERS;
  private isSignedIn = false;

  constructor() {
    this.form = document.getElementById('form-servers') as HTMLFormElement;
    this.inputAuthApiUrl = document.getElementById('auth-api-url') as HTMLInputElement;
    this.inputDataApiUrl = document.getElementById('data-api-url') as HTMLInputElement;
    this.logoutNotice = document.getElementById('logout-notice') as HTMLElement;
    this.feedback = document.getElementById('servers-feedback') as HTMLElement;
    this.btnSave = document.getElementById('btn-save-servers') as HTMLButtonElement;
    this.btnDefaultServers = document.getElementById('btn-default-servers') as HTMLButtonElement;

    showDefaultUrl('auth-api-default', CONFIG.DEFAULT_SERVERS.authApiUrl);
    showDefaultUrl('data-api-default', CONFIG.DEFAULT_SERVERS.dataApiUrl);
    this.initEvents();
  }

  /**
   * Shows the servers in use.
   */
  async show(): Promise<void> {
    this.currentServers = await ServersService.getServers();
    this.isSignedIn = (await StorageService.getToken()) !== null;

    this.fillForm(this.currentServers);
  }

  private initEvents(): void {
    this.form.addEventListener('input', () => {
      setFeedback(this.feedback);
      this.updateButtons();
    });

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (this.reportInvalidUrl(this.inputAuthApiUrl) || this.reportInvalidUrl(this.inputDataApiUrl)) return;
      void this.changeServers(this.readTypedServers());
    });

    this.btnDefaultServers.addEventListener('click', () => {
      this.fillForm(CONFIG.DEFAULT_SERVERS);

      /* When signed in, the notice is now shown: the change waits for the button that confirms it */
      if (this.isSignedIn) this.btnSave.focus();
      else void this.changeServers(CONFIG.DEFAULT_SERVERS);
    });

    /* Signed in or out in the popup, or on the website, while this page is open */
    StorageService.onTokenChanged(() => void this.updateSession());
  }

  private async changeServers(servers: Servers): Promise<void> {
    setFeedback(this.feedback);
    this.setAllBusy(true);

    try {
      /* Nothing may be awaited before this line: the browsers only accept this request during the click */
      const isGranted = await ext.permissions.request({ origins: ServersService.getRequiredOrigins(servers) });
      if (!isGranted) {
        setFeedback(this.feedback, "Sans cette autorisation, l'extension ne peut pas utiliser ces serveurs.", 'error');
        return;
      }

      await ServersService.useServers(servers);
      await this.show();
      setFeedback(this.feedback, 'Serveurs enregistrés. Vous pouvez fermer cette page.', 'success');
    } catch {
      setFeedback(this.feedback, "Impossible d'enregistrer les serveurs. Réessayez.", 'error');
    } finally {
      this.setAllBusy(false);
      this.updateButtons();
    }
  }

  /**
   * Shows under a field why its address cannot be used.
   * @returns Whether the address is invalid
   */
  private reportInvalidUrl(input: HTMLInputElement): boolean {
    const error = findServerUrlError(input.value);
    if (!error) return false;

    input.setCustomValidity(error);
    input.reportValidity();
    return true;
  }

  private fillForm(servers: Servers): void {
    this.inputAuthApiUrl.value = servers.authApiUrl;
    this.inputDataApiUrl.value = servers.dataApiUrl;
    this.updateButtons();
  }

  private readTypedServers(): Servers {
    return {
      authApiUrl: normalizeServerUrl(this.inputAuthApiUrl.value),
      dataApiUrl: normalizeServerUrl(this.inputDataApiUrl.value)
    };
  }

  private async updateSession(): Promise<void> {
    this.isSignedIn = (await StorageService.getToken()) !== null;
    this.updateButtons();
  }

  /* Tells that the change signs the user out before the click: a dialog would make the browser refuse the permission request */
  private updateButtons(): void {
    const isChanged = !areSameServers(this.readTypedServers(), this.currentServers);
    const isSignedOutByChange = isChanged && this.isSignedIn;

    this.logoutNotice.classList.toggle('hidden', !isSignedOutByChange);
    this.btnSave.textContent = isSignedOutByChange ? 'Changer et se déconnecter' : 'Enregistrer';
    this.btnSave.disabled = !isChanged;
    this.btnDefaultServers.disabled = areSameServers(this.currentServers, CONFIG.DEFAULT_SERVERS);
  }

  private setAllBusy(isBusy: boolean): void {
    setBusy(this.btnSave, isBusy);
    setBusy(this.btnDefaultServers, isBusy);
  }
}

function showDefaultUrl(elementId: string, url: string): void {
  const element = document.getElementById(elementId) as HTMLElement;
  element.textContent = `Par défaut : ${url}`;
}
