import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.1:2',
  releaseNotes: {
    en_US:
      'The web server no longer serves files that reveal the installed version, such as the changelog. If your Booking Page is on the public internet, turn on **Require CAPTCHA** under **Settings** → **Booking Settings** in Admin to keep scripts from making fake bookings.',
    es_ES:
      'El servidor web ya no sirve archivos que revelan la versión instalada, como el registro de cambios. Si tu página de reservas está en internet, activa **Require CAPTCHA** en **Settings** → **Booking Settings** en Admin para evitar que los scripts creen reservas falsas.',
    de_DE:
      'Der Webserver liefert keine Dateien mehr aus, die die installierte Version verraten, etwa das Änderungsprotokoll. Wenn deine Buchungsseite öffentlich im Internet steht, schalte in Admin unter **Settings** → **Booking Settings** die Option **Require CAPTCHA** ein, damit Skripte keine falschen Buchungen anlegen.',
    pl_PL:
      'Serwer WWW nie udostępnia już plików ujawniających zainstalowaną wersję, takich jak lista zmian. Jeśli Twoja strona rezerwacji jest dostępna w internecie, włącz w Admin opcję **Require CAPTCHA** w **Settings** → **Booking Settings**, aby skrypty nie tworzyły fałszywych rezerwacji.',
    fr_FR:
      'Le serveur web ne sert plus les fichiers qui révèlent la version installée, comme le journal des modifications. Si votre page de réservation est accessible sur Internet, activez **Require CAPTCHA** sous **Settings** → **Booking Settings** dans Admin pour empêcher les scripts de créer de fausses réservations.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
