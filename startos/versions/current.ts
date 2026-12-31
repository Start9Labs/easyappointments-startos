import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.1:3',
  releaseNotes: {
    en_US:
      'Adds the **Set Jitsi Server** action, which gives every new appointment a video call link on Jitsi on this server or any other Jitsi server. Once you run it, it controls the Jitsi switch under **Integrations** in Admin.',
    es_ES:
      'Añade la acción **Establecer servidor Jitsi**, que da a cada cita nueva un enlace de videollamada en Jitsi en este servidor o en cualquier otro servidor Jitsi. Una vez ejecutada, controla el interruptor de Jitsi en **Integrations**, en Admin.',
    de_DE:
      'Neue Aktion **Jitsi-Server festlegen**: Sie gibt jedem neuen Termin einen Videoanruf-Link auf Jitsi auf diesem Server oder einem beliebigen anderen Jitsi-Server. Sobald du sie ausführst, steuert sie den Jitsi-Schalter unter **Integrations** in Admin.',
    pl_PL:
      'Dodaje akcję **Ustaw serwer Jitsi**, która dodaje do każdej nowej wizyty link do rozmowy wideo na Jitsi na tym serwerze lub na dowolnym innym serwerze Jitsi. Po jej uruchomieniu steruje ona przełącznikiem Jitsi w sekcji **Integrations** w Admin.',
    fr_FR:
      'Ajoute l’action **Définir le serveur Jitsi**, qui donne à chaque nouveau rendez-vous un lien d’appel vidéo sur Jitsi sur ce serveur ou tout autre serveur Jitsi. Une fois exécutée, elle contrôle l’interrupteur Jitsi sous **Integrations** dans Admin.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
