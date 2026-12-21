import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.1:2',
  releaseNotes: {
    en_US:
      'New installs now require a CAPTCHA to book, sign in or reset a password. This update leaves your setting as it is: to turn it on, go to **Settings** → **Booking Settings** → **Require CAPTCHA** in Admin. The web server no longer serves files that reveal the installed version, such as the changelog.',
    es_ES:
      'Las instalaciones nuevas ahora exigen un CAPTCHA para reservar, iniciar sesión o restablecer una contraseña. Esta actualización no cambia tu configuración: para activarlo, ve a **Settings** → **Booking Settings** → **Require CAPTCHA** en Admin. El servidor web ya no sirve archivos que revelan la versión instalada, como el registro de cambios.',
    de_DE:
      'Neue Installationen verlangen jetzt ein CAPTCHA zum Buchen, Anmelden oder Zurücksetzen eines Passworts. Dieses Update lässt deine Einstellung unverändert: Zum Einschalten öffne in Admin **Settings** → **Booking Settings** → **Require CAPTCHA**. Der Webserver liefert keine Dateien mehr aus, die die installierte Version verraten, etwa das Änderungsprotokoll.',
    pl_PL:
      'Nowe instalacje wymagają teraz kodu CAPTCHA przy rezerwacji, logowaniu i resetowaniu hasła. Ta aktualizacja nie zmienia Twojego ustawienia: aby je włączyć, przejdź w Admin do **Settings** → **Booking Settings** → **Require CAPTCHA**. Serwer WWW nie udostępnia już plików ujawniających zainstalowaną wersję, takich jak lista zmian.',
    fr_FR:
      'Les nouvelles installations exigent désormais un CAPTCHA pour réserver, se connecter ou réinitialiser un mot de passe. Cette mise à jour ne modifie pas votre réglage : pour l’activer, ouvrez **Settings** → **Booking Settings** → **Require CAPTCHA** dans Admin. Le serveur web ne sert plus les fichiers qui révèlent la version installée, comme le journal des modifications.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
