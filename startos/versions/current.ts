import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.1:3',
  releaseNotes: {
    en_US:
      'Adds the **Set Jitsi Server** action, so the video call links created for appointments can use your own Jitsi server instead of meet.jit.si.',
    es_ES:
      'Añade la acción **Establecer servidor Jitsi**, para que los enlaces de videollamada de las citas usen tu propio servidor Jitsi en lugar de meet.jit.si.',
    de_DE:
      'Neue Aktion **Jitsi-Server festlegen**: Die Videoanruf-Links für Termine können jetzt deinen eigenen Jitsi-Server statt meet.jit.si verwenden.',
    pl_PL:
      'Dodaje akcję **Ustaw serwer Jitsi**, dzięki której linki do rozmów wideo tworzone dla wizyt mogą używać Twojego własnego serwera Jitsi zamiast meet.jit.si.',
    fr_FR:
      'Ajoute l’action **Définir le serveur Jitsi**, pour que les liens d’appel vidéo des rendez-vous utilisent votre propre serveur Jitsi au lieu de meet.jit.si.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
