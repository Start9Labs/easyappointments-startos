import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { localJitsiUrls } from '../utils'

const { InputSpec, Value, Variants } = sdk

// PHP limits the full hostname to 253 characters.
const maxJitsiUrlLength = 200
const invalidJitsiUrl = 'Must be a web address such as https://meet.example.com'
const label = '[A-Za-z0-9]([A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?'
const port =
  '([1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])'

export const setJitsiServer = sdk.Action.withInput(
  'set-jitsi-server',

  async ({ effects }) => ({
    name: i18n('Set Jitsi Server'),
    description: i18n(
      'Choose the Jitsi server that hosts the video call links Easy!Appointments creates for new appointments. Links are created only while Jitsi is enabled under Integrations in Admin.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  InputSpec.of({
    jitsi: Value.dynamicUnion(async ({ effects }) => {
      const urls = await localJitsiUrls(effects).once()
      return {
        name: i18n('Jitsi Server'),
        description: i18n(
          'To use Jitsi on this server, install Jitsi Meet from the marketplace first.',
        ),
        default: urls.length ? 'local' : 'external',
        disabled: urls.length ? false : ['local'],
        variants: Variants.of({
          local: {
            name: i18n('Jitsi on this server'),
            spec: InputSpec.of({
              url: Value.dynamicSelect(async () => ({
                name: i18n('Address'),
                description: i18n(
                  'The Jitsi address your customers will open. Customers outside your network need a public domain.',
                ),
                default: urls[0] ?? null,
                values: Object.fromEntries(urls.map((url) => [url, url])),
              })),
            }),
          },
          external: {
            name: i18n('External Jitsi server'),
            spec: InputSpec.of({
              url: Value.text({
                name: i18n('Jitsi URL'),
                description: i18n(
                  'The address your customers use to reach the Jitsi server.',
                ),
                required: true,
                default: 'https://meet.jit.si',
                placeholder: 'https://meet.example.com',
                inputmode: 'url',
                maxLength: maxJitsiUrlLength,
                patterns: [
                  {
                    regex: `^(?=.{1,${maxJitsiUrlLength}}$)https?://${label}(\\.${label})*(:${port})?(/[A-Za-z0-9._~\\-]+)*/?$`,
                    description: i18n(invalidJitsiUrl),
                  },
                ],
              }),
            }),
          },
        }),
      }
    }),
  }),

  async ({ effects }) => {
    const jitsi = await storeJson.read((s) => s.jitsi).once()
    return jitsi
      ? { jitsi: { selection: jitsi.server, value: { url: jitsi.url } } }
      : null
  },

  async ({ effects, input }) => {
    const { selection: server, value } = input.jitsi
    if (!URL.canParse(value.url)) throw new Error(i18n(invalidJitsiUrl))
    await storeJson.merge(effects, { jitsi: { server, url: value.url } })
  },
)
