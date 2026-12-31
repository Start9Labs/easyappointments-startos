import { T } from '@start9labs/start-sdk'
import {
  uiHostId as jitsiHostId,
  uiInterfaceId as jitsiInterfaceId,
} from 'jitsi-startos/startos/utils'
import { sdk } from './sdk'

export const uiPort = 80
export const uiHostId = 'ui'
export const bookingInterfaceId = 'booking'
export const adminInterfaceId = 'admin'

export const MYSQL_DATADIR = '/var/lib/mysql'
export const DB_NAME = 'easyappointments'
export const APP_DIR = '/var/www/html'
export const STORAGE_DIRS = ['backups', 'cache', 'logs', 'sessions', 'uploads']

// The StartOS reverse proxy connects from the LXC bridge and sends X-Forwarded-For.
export const PROXY_IPS = '10.0.3.0/24'

const php = (value: string) =>
  `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`

export function configPhp(baseUrl: string, dbPassword: string) {
  return `<?php
class Config
{
    const BASE_URL = ${php(baseUrl.replace(/\/+$/, ''))};
    const LANGUAGE = 'english';
    const DEBUG_MODE = false;
    const DB_HOST = '127.0.0.1';
    const DB_NAME = ${php(DB_NAME)};
    const DB_USERNAME = 'root';
    const DB_PASSWORD = ${php(dbPassword)};
}
`
}

export function emailPhp(smtp: T.SmtpValue | null) {
  const lines = smtp
    ? [
        `$config['protocol'] = 'smtp';`,
        `$config['smtp_host'] = ${php(smtp.host)};`,
        `$config['smtp_port'] = ${Number(smtp.port)};`,
        // CodeIgniter: 'tls' issues STARTTLS, 'ssl' is implicit TLS.
        `$config['smtp_crypto'] = ${smtp.security === 'tls' ? "'ssl'" : "'tls'"};`,
        `$config['smtp_auth'] = ${smtp.username ? 'TRUE' : 'FALSE'};`,
        `$config['smtp_user'] = ${php(smtp.username ?? '')};`,
        `$config['smtp_pass'] = ${php(smtp.password ?? '')};`,
        `$config['from_address'] = ${php(smtp.from.match(/<([^>]+)>/)?.[1] ?? smtp.from)};`,
        `$config['from_name'] = ${php(smtp.from.match(/^\s*"?([^"<]*?)"?\s*</)?.[1] ?? '')};`,
      ]
    : [`$config['protocol'] = 'mail';`]
  return `<?php defined('BASEPATH') or exit('No direct script access allowed');

$config['useragent'] = 'Easy!Appointments';
$config['mailtype'] = 'html';
${lines.join('\n')}
$config['crlf'] = "\\r\\n";
$config['newline'] = "\\r\\n";
`
}

const maxPhpHostnameLength = 253
const dnsLabel = '[A-Za-z0-9](?:[A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?'
const dnsHostname = `${dnsLabel}(?:\\.${dnsLabel})*`
const ipv6Hostname = '\\[[0-9A-Fa-f:.]+\\]'
const jitsiScheme = 'https?://'
const jitsiPortPattern =
  '[1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5]'
const jitsiUrlSuffix = `(?::(?:${jitsiPortPattern}))?(?:/[A-Za-z0-9._~\\-]+)*/?`

export const maxExternalJitsiUrlLength = 200
export const externalJitsiUrlPattern = `^(?=.{1,${maxExternalJitsiUrlLength}}$)${jitsiScheme}${dnsHostname}${jitsiUrlSuffix}$`
const localJitsiUrlPattern = new RegExp(
  `^${jitsiScheme}(?:${dnsHostname}|${ipv6Hostname})${jitsiUrlSuffix}$`,
)

/** Enabled Jitsi addresses that can produce a valid appointment link. */
export const localJitsiUrls = (effects: T.Effects) =>
  sdk.host.get(effects, { packageId: 'jitsi', hostId: jitsiHostId }, (host) => {
    const binding = Object.values(host?.bindings ?? {}).find(
      ({ interfaces }) => jitsiInterfaceId in interfaces,
    )
    const address = binding?.interfaces[jitsiInterfaceId]?.addressInfo.nonLocal
    if (!address) return []
    return address
      .format('hostname-info')
      .filter((h) => h.hostname.length <= maxPhpHostnameLength)
      .sort(
        (a, b) =>
          Number(b.metadata.kind === 'public-domain') -
            Number(a.metadata.kind === 'public-domain') ||
          Number(b.ssl) - Number(a.ssl),
      )
      .map(address.toUrl)
      .filter((url) => localJitsiUrlPattern.test(url) && URL.canParse(url))
  })

// Upstream hardcodes https://meet.jit.si/ in this class.
export const jitsiClientPhp = (
  url: string,
) => `<?php defined('BASEPATH') or exit('No direct script access allowed');

class Jitsi_client
{
    public function generate_link(): string
    {
        return ${php(url.replace(/\/+$/, '') + '/')} . bin2hex(random_bytes(8));
    }
}
`

export const phpIni = `xdebug.mode = off
`

export const apacheConf = `ServerName localhost
<LocationMatch "^/(?!$|index\\.php(/|$)|assets/)">
    Require all denied
</LocationMatch>
`

/** The app image with its storage volume mounted and the package-owned config files in place. */
export async function appSubcontainer(
  effects: T.Effects,
  name: string,
  files: { config: string; email: string },
) {
  const sub = sdk.SubContainer.of(
    effects,
    { imageId: 'app' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.storage,
      subpath: null,
      mountpoint: `${APP_DIR}/storage`,
      readonly: false,
    }),
    name,
  )
  await sub.writeFile(`${APP_DIR}/config.php`, files.config)
  await sub.writeFile(`${APP_DIR}/application/config/email.php`, files.email)
  await sub.writeFile('/usr/local/etc/php/conf.d/zz-startos.ini', phpIni)
  await sub.writeFile('/etc/apache2/conf-enabled/zz-startos.conf', apacheConf)
  return sub
}

export function mysqlSubcontainer(effects: T.Effects, name: string) {
  return sdk.SubContainer.of(
    effects,
    { imageId: 'mysql' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.mysql,
      subpath: null,
      mountpoint: MYSQL_DATADIR,
      readonly: false,
    }),
    name,
  )
}

export const chownStorage: [string, ...string[]] = [
  'sh',
  '-c',
  `cd ${APP_DIR}/storage && mkdir -p ${STORAGE_DIRS.join(' ')} && chown -R www-data:www-data .`,
]

export function mysqlDaemon(
  sub: ReturnType<typeof mysqlSubcontainer>,
  password: string,
) {
  return {
    subcontainer: sub,
    exec: {
      command: sdk.useEntrypoint(['--bind-address=127.0.0.1', '--mysqlx=OFF']),
      env: { MYSQL_ROOT_PASSWORD: password, MYSQL_DATABASE: DB_NAME },
    },
    ready: {
      display: null,
      fn: async (signal: AbortSignal) => {
        const { exitCode } = await sub.exec(
          ['mysql', '-h', '127.0.0.1', '-u', 'root', '-e', 'SELECT 1'],
          { env: { MYSQL_PWD: password }, abort: signal },
        )
        return exitCode === 0
          ? { result: 'success' as const, message: null }
          : { result: 'starting' as const, message: null }
      },
    },
    requires: [],
  }
}

export const applyAdminPasswordPhp = `
$password = getenv('ADMIN_PASSWORD');
if ($password === false || $password === '') exit(0);
$marker = '${APP_DIR}/storage/.startos-admin-password';
$digest = hash('sha256', $password);
if (@file_get_contents($marker) === $digest) exit(0);
$db = new mysqli('127.0.0.1', 'root', getenv('DB_PASSWORD'), '${DB_NAME}');
$row = $db->query("SELECT u.id FROM ea_users u JOIN ea_roles r ON r.id = u.id_roles WHERE r.slug = 'admin' ORDER BY u.id LIMIT 1")->fetch_row();
if (!$row) { fwrite(STDERR, "No admin account found\\n"); exit(1); }
$hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
$stmt = $db->prepare('UPDATE ea_user_settings SET password = ? WHERE id_users = ?');
$stmt->bind_param('si', $hash, $row[0]);
$stmt->execute();
if ($stmt->affected_rows !== 1) { fwrite(STDERR, "Admin password not updated\\n"); exit(1); }
file_put_contents($marker, $digest);
echo "Applied the StartOS admin password\\n";
`

/** Empty JITSI_ENABLED, before Set Jitsi Server has run, leaves the app's own switch alone. */
export const applyJitsiEnabledPhp = `
$enabled = getenv('JITSI_ENABLED');
if ($enabled === false || $enabled === '') exit(0);
$db = new mysqli('127.0.0.1', 'root', getenv('DB_PASSWORD'), '${DB_NAME}');
$exists = $db->query("SELECT 1 FROM ea_settings WHERE name = 'jitsi_enabled'")->num_rows > 0;
$stmt = $db->prepare($exists
    ? "UPDATE ea_settings SET value = ?, update_datetime = NOW() WHERE name = 'jitsi_enabled'"
    : "INSERT INTO ea_settings (name, value, create_datetime, update_datetime) VALUES ('jitsi_enabled', ?, NOW(), NOW())");
$stmt->bind_param('s', $enabled);
$stmt->execute();
`
