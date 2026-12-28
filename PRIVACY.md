# Politique de confidentialité – Extension Econoris

*Dernière mise à jour : 28 décembre 2026*

*[English version below](#privacy-policy--econoris-extension)*

L'extension Econoris pour Chrome et Firefox permet d'ajouter une dépense ou un revenu à votre compte Econoris depuis votre navigateur. Cette page explique quelles données elle utilise et pourquoi.

## En résumé

- L'extension ne lit pas les pages que vous visitez et ne suit pas votre navigation.
- Elle n'envoie que ce que vous saisissez vous-même, et uniquement aux serveurs d'Econoris, ou à ceux que vous choisissez à leur place.
- Aucune donnée n'est vendue, ni utilisée pour de la publicité ou du profilage.

## Données envoyées aux serveurs d'Econoris

| Donnée | Quand | Pourquoi |
| --- | --- | --- |
| Adresse email | À la connexion | Vous identifier et vous envoyer le code de vérification. Un compte est créé à la première connexion, avec un pseudo tiré de la partie de l'email située avant le « @ ». |
| Code de vérification et jeton de session | À la connexion, puis à chaque ajout d'opération | Prouver que vous êtes bien le titulaire du compte. |
| Opérations saisies (montant, nom, catégorie, date) | Quand vous validez le formulaire | Les enregistrer dans votre budget Econoris. |
| Adresse IP | À chaque requête | Elle est reçue par tout serveur web. Elle sert à la sécurité du service (limitation du nombre de requêtes, journaux techniques, dernière connexion). |

Les journaux techniques du service de données d'Econoris enregistrent, pour chaque requête, l'adresse IP, la date, la requête et l'adresse email du compte qui l'envoie. Ils sont conservés temporairement, pour la sécurité du service et la protection contre les abus.

Ces données sont envoyées en HTTPS à deux services exploités par l'éditeur de l'extension :

- `api.floraccess.florobart.fr` : service d'authentification (FlorAccess) ;
- `api.econoris.fr` : service de données d'Econoris.

### Si vous choisissez d'autres serveurs

Vous pouvez remplacer ces deux services par d'autres serveurs, par exemple les vôtres, avec le lien « Serveur personnalisé ». Votre navigateur vous demande alors d'autoriser l'extension à y accéder. Les données ci-dessus sont envoyées en HTTPS à ces serveurs, et plus à ceux d'Econoris. L'éditeur de l'extension n'y a pas accès : la personne qui gère ces serveurs est responsable de vos données.

## Données conservées dans votre navigateur

| Donnée | Durée |
| --- | --- |
| Jeton de session | Jusqu'à son expiration, votre déconnexion ou la désinstallation de l'extension. |
| Demande de connexion en cours (email et jeton temporaire) | 30 minutes au plus, et jamais au-delà de la fermeture du navigateur. |
| Thème choisi (clair, sombre ou système) | Jusqu'à la désinstallation de l'extension. |
| Liste des catégories d'Econoris (la même pour tous les utilisateurs) | Mise à jour une fois par jour, jusqu'à un changement de serveurs ou la désinstallation de l'extension. |
| Dernières catégories choisies (5 au plus), pour vous les proposer en premier | Jusqu'à votre déconnexion ou la désinstallation de l'extension. |
| Adresses des serveurs que vous avez choisis à la place de ceux d'Econoris | Jusqu'à votre retour aux serveurs par défaut ou la désinstallation de l'extension. |

Ces données sont rangées dans l'espace de stockage réservé à l'extension. Les sites web et les autres extensions n'y ont pas accès.

## Accès au site Econoris

L'extension exécute un script sur un seul site : `app.econoris.fr`. Si vous y êtes déjà connecté, ce script reprend votre session pour vous éviter de vous reconnecter dans l'extension, sauf si vous avez choisi d'autres serveurs. Il ne lit rien d'autre et ne fonctionne sur aucun autre site.

## Ce que l'extension ne fait pas

- Elle ne collecte pas votre historique de navigation ni le contenu des pages.
- Elle ne contient ni publicité, ni outil de mesure d'audience, ni traceur.
- Elle ne transmet aucune donnée à des tiers.
- Elle ne télécharge et n'exécute aucun code distant.

## Partage des données

Vos données ne sont ni vendues, ni louées, ni cédées.

## Conservation et suppression

Votre compte et vos opérations sont conservés tant que vous ne supprimez pas votre compte. Les comptes inactifs ne sont pas supprimés automatiquement. Vous pouvez à tout moment :

- vous déconnecter de l'extension, ce qui efface de votre navigateur le jeton de session et les dernières catégories choisies ;
- désinstaller l'extension, ce qui efface toutes les données qu'elle a enregistrées dans votre navigateur ;
- modifier ou supprimer vos opérations depuis l'application Econoris ;
- supprimer votre compte depuis l'application Econoris, grâce au bouton de suppression du compte : la suppression est définitive.

Vous pouvez aussi demander cette suppression par email à l'adresse ci-dessous.

## Vos droits

Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de portabilité et d'opposition sur vos données. Pour les exercer, écrivez à l'adresse ci-dessous. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).

## Contact

Responsable du traitement : Floris Robart
Email : <contact@econoris.fr>
Code source : <https://github.com/FloRobart/econoris-extension>

## Modifications

Toute modification de cette politique sera publiée sur cette page, avec une nouvelle date de mise à jour.

---

# Privacy Policy – Econoris extension

*Last updated: December 28, 2026*

The Econoris extension for Chrome and Firefox lets you add an expense or an income entry to your Econoris account from your browser. This page explains which data it uses and why.

## Summary

- The extension does not read the pages you visit and does not track your browsing.
- It only sends what you type yourself, and only to the Econoris servers, or to the ones you choose instead.
- No data is sold or used for advertising or profiling.

## Data sent to the Econoris servers

| Data | When | Why |
| --- | --- | --- |
| Email address | At sign-in | To identify you and send you the verification code. An account is created on first sign-in, with a nickname taken from the part of the email before the "@". |
| Verification code and session token | At sign-in, then each time you add an entry | To prove that you own the account. |
| Entries you type (amount, name, category, date) | When you submit the form | To save them in your Econoris budget. |
| IP address | On every request | Every web server receives it. It is used to keep the service secure (rate limiting, technical logs, last sign-in). |

The technical logs of the Econoris data service record, for each request, the IP address, the date, the request and the email address of the account that sends it. They are kept for a limited time, to keep the service secure and to protect it against abuse.

This data is sent over HTTPS to two services run by the publisher of the extension:

- `api.floraccess.florobart.fr`: authentication service (FlorAccess);
- `api.econoris.fr`: Econoris data service.

### If you choose other servers

You can replace these two services with other servers, for example your own, using the "Serveur personnalisé" link. Your browser then asks you to let the extension access them. The data above is sent over HTTPS to these servers, and no longer to the Econoris ones. The publisher of the extension has no access to them: whoever runs these servers is responsible for your data.

## Data kept in your browser

| Data | How long |
| --- | --- |
| Session token | Until it expires, you sign out, or you uninstall the extension. |
| Pending sign-in request (email and temporary token) | 30 minutes at most, and never after the browser is closed. |
| Chosen theme (light, dark or system) | Until you uninstall the extension. |
| List of the Econoris categories (the same for every user) | Refreshed once a day, until you change servers or uninstall the extension. |
| Last chosen categories (5 at most), to suggest them first | Until you sign out or uninstall the extension. |
| Addresses of the servers you chose instead of the Econoris ones | Until you go back to the default servers or uninstall the extension. |

This data is kept in the storage area reserved for the extension. Websites and other extensions cannot access it.

## Access to the Econoris website

The extension runs a script on a single website: `app.econoris.fr`. If you are already signed in there, this script reuses your session so that you do not have to sign in again in the extension, unless you chose other servers. It reads nothing else and does not run on any other website.

## What the extension does not do

- It does not collect your browsing history or the content of web pages.
- It contains no advertising, analytics or trackers.
- It does not share any data with third parties.
- It does not download or run any remote code.

## Data sharing

Your data is not sold, rented or transferred.

## Retention and deletion

Your account and your entries are kept until you delete your account. Inactive accounts are not deleted automatically. At any time, you can:

- sign out of the extension, which removes the session token and the last chosen categories from your browser;
- uninstall the extension, which removes all the data it stored in your browser;
- edit or delete your entries from the Econoris app;
- delete your account from the Econoris app, using the account deletion button: the deletion is permanent.

You can also request this deletion by email, using the address below.

## Your rights

Under the GDPR, you have the right to access, correct, erase, export and object to the processing of your data. To exercise these rights, write to the address below. You may also lodge a complaint with your data protection authority (in France, the CNIL).

## Contact

Data controller: Floris Robart
Email: <contact@econoris.fr>
Source code: <https://github.com/FloRobart/econoris-extension>

## Changes

Any change to this policy will be published on this page, with a new "last updated" date.
