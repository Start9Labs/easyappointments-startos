import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.1:1',
  releaseNotes: {
    en_US:
      'Fixes hangs when starting or stopping the service. The Web Interface check now fails if the login page returns an error. When submitting SMTP settings through the API, omit unset optional text fields or send `null` instead of an empty string.',
    es_ES:
      'Corrige bloqueos al iniciar o detener el servicio. La comprobación de la interfaz web ahora falla si la página de inicio de sesión devuelve un error. Al enviar la configuración SMTP por la API, omite los campos de texto opcionales sin valor o envía `null` en lugar de una cadena vacía.',
    de_DE:
      'Behebt Hänger beim Starten oder Stoppen des Dienstes. Die Prüfung der Weboberfläche schlägt jetzt fehl, wenn die Anmeldeseite einen Fehler zurückgibt. Bei SMTP-Einstellungen über die API ungenutzte optionale Textfelder weglassen oder `null` statt einer leeren Zeichenfolge übergeben.',
    pl_PL:
      'Naprawiono zawieszanie się usługi podczas uruchamiania lub zatrzymywania. Sprawdzanie interfejsu WWW zgłasza teraz błąd, gdy strona logowania zwraca błąd. Przy przesyłaniu ustawień SMTP przez API pomiń niewypełnione opcjonalne pola tekstowe lub przekaż `null` zamiast pustego ciągu znaków.',
    fr_FR:
      'Corrige les blocages au démarrage ou à l’arrêt du service. La vérification de l’interface web échoue désormais si la page de connexion renvoie une erreur. Lors de l’envoi des paramètres SMTP via l’API, omettez les champs de texte facultatifs non renseignés ou envoyez `null` au lieu d’une chaîne vide.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
