import './styles/popup.css';
import './styles/options.css';

import { applySavedTheme } from './core/theme';
import { localizeValidation } from './core/validation';
import { ServersView } from './modules/servers/servers.view';

applySavedTheme();

function init(): void {
  document.querySelectorAll('form').forEach(localizeValidation);
  void new ServersView().show();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
