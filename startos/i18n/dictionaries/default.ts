export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Easy!Appointments!': 0,
  'store.json not found': 1,
  'Web Interface': 2,
  'The web interface is ready': 3,
  'The web interface is not ready': 4,

  // interfaces.ts
  'Booking Page': 5,
  'The public page where customers book appointments': 6,
  Admin: 21,
  'The staff backend for managing appointments, users and settings': 22,

  // primaryUrl.ts
  'Set Primary URL': 7,
  'Choose the address Easy!Appointments puts in the links it emails to customers and staff, such as appointment changes and password resets.': 8,
  URL: 9,

  // init/index.ts
  'Choose the address that links in emails to customers and staff should use': 10,

  // init/watchAdminPassword.ts
  'Set the administrator password before signing in': 11,

  // actions/setAdminPassword.ts
  'Set Admin Password': 12,
  'Generate a new random password for the administrator account. If the service is running, it restarts to apply it.': 13,
  'Replaces the current administrator password.': 14,
  'Administrator Credentials': 15,
  'Sign in on the Admin interface with these credentials. The password takes effect once the service has started.': 16,
  Username: 17,
  Password: 18,

  // actions/manageSmtp.ts
  'Configure SMTP': 19,
  'Set the mail server Easy!Appointments uses for booking confirmations, notifications and password resets.': 20,

  // actions/setJitsiServer.ts
  'Set Jitsi Server': 23,
  'Choose the Jitsi server that hosts the video call links Easy!Appointments creates for new appointments. Links are created only while Jitsi is enabled under Integrations in Admin.': 24,
  'Jitsi URL': 25,
  'The address your customers use to reach the Jitsi server.': 26,
  'Must be a web address such as https://meet.example.com': 27,
  'Jitsi Server': 28,
  'To use Jitsi on this server, install Jitsi Meet from the marketplace first.': 29,
  'Jitsi on this server': 30,
  Address: 31,
  'The Jitsi address your customers will open. Customers outside your network need a public domain.': 32,
  'External Jitsi server': 33,
  'Choose an address listed for Jitsi on this server.': 36,

  // dependencies.ts
  'Hosts the video calls linked from appointments': 34,

  // init/watchJitsiAddress.ts
  'Jitsi no longer has the address used in video call links. Choose another.': 35,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
