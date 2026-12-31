import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import {
  externalJitsiUrlPattern,
  localJitsiUrls,
  maxExternalJitsiUrlLength,
} from '../utils'

const { InputSpec, Value, Variants } = sdk
const invalidJitsiUrl = 'Must be a web address such as https://meet.example.com'

export const setJitsiServer = sdk.Action.withInput(
  'set-jitsi-server',

  async ({ effects }) => ({
    name: i18n('Set Jitsi Server'),
    description: i18n(
      'Give every new appointment its own Jitsi video call link, and choose the Jitsi server that hosts the calls. This replaces the Jitsi switch under Integrations in Admin.',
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
          off: { name: i18n('Off'), spec: InputSpec.of({}) },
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
                maxLength: maxExternalJitsiUrlLength,
                patterns: [
                  {
                    regex: externalJitsiUrlPattern,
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
    if (!jitsi) return null
    return {
      jitsi:
        jitsi.server === 'off'
          ? { selection: jitsi.server, value: {} }
          : { selection: jitsi.server, value: { url: jitsi.url } },
    }
  },

  async ({ effects, input }) => {
    const { jitsi: choice } = input
    const server = choice.selection
    const url = choice.selection === 'off' ? '' : choice.value.url
    if (server === 'local') {
      if (!(await localJitsiUrls(effects).once()).includes(url)) {
        throw new Error(
          i18n('Choose an address listed for Jitsi on this server.'),
        )
      }
    } else if (server === 'external' && !URL.canParse(url)) {
      throw new Error(i18n(invalidJitsiUrl))
    }

    const saved = await storeJson.read((s) => s.jitsi).once()
    if (saved && saved.server === server && saved.url === url) {
      // The Admin switch can differ from the saved choice.
      return sdk.restart(effects)
    }
    return storeJson.merge(effects, { jitsi: { server, url } })
  },
)
