import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

// Easy!Appointments refuses a booking whose meeting link fails PHP's FILTER_VALIDATE_URL.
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

  sdk.InputSpec.of({
    jitsiUrl: sdk.Value.text({
      name: i18n('Jitsi URL'),
      description: i18n(
        'The address your customers use to reach your Jitsi server. Leave empty to use the public server at meet.jit.si.',
      ),
      required: false,
      default: null,
      placeholder: 'https://meet.example.com',
      inputmode: 'url',
      maxLength: 200,
      patterns: [
        {
          regex: `^https?://${label}(\\.${label})*(:${port})?(/[A-Za-z0-9._~\\-]+)*/?$`,
          description: i18n(
            'Must be a web address such as https://meet.example.com',
          ),
        },
      ],
    }),
  }),

  async ({ effects }) => ({
    jitsiUrl: (await storeJson.read((s) => s.jitsiUrl).once()) || null,
  }),

  async ({ effects, input }) =>
    storeJson.merge(effects, { jitsiUrl: input.jitsiUrl ?? '' }),
)
