import { FileHelper, smtpShape, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

const shape = z.looseObject({
  dbPassword: z.string(),
  adminPassword: z.string().optional().catch(undefined),
  primaryUrl: z.string().catch(''),
  smtp: smtpShape,
  jitsi: z
    .looseObject({
      server: z.enum(['off', 'local', 'external']),
      url: z.string(),
    })
    .optional()
    .catch(undefined),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: './store.json' },
  shape,
)
