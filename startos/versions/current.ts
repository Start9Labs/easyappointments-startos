import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.1:3',
  releaseNotes: {
    en_US:
      'Adds the **Set Jitsi Server** action, so the video call links created for appointments can use Jitsi on this server, or any other Jitsi server, instead of meet.jit.si.',
    es_ES:
      'Añade la acción **Establecer servidor Jitsi**, para que los enlaces de videollamada de las citas usen Jitsi en este servidor, o cualquier otro servidor Jitsi, en lugar de meet.jit.si.',
    de_DE:
      'Neue Aktion **Jitsi-Server festlegen**: Die Videoanruf-Links für Termine können jetzt Jitsi auf diesem Server oder einen beliebigen anderen Jitsi-Server statt meet.jit.si verwenden.',
    pl_PL:
      'Dodaje akcję **Ustaw serwer Jitsi**, dzięki której linki do rozmów wideo tworzone dla wizyt mogą używać Jitsi na tym serwerze lub dowolnego innego serwera Jitsi zamiast meet.jit.si.',
    fr_FR:
      'Ajoute l’action **Définir le serveur Jitsi**, pour que les liens d’appel vidéo des rendez-vous utilisent Jitsi sur ce serveur, ou tout autre serveur Jitsi, au lieu de meet.jit.si.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
