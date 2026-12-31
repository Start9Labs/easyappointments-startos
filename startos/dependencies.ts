import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'

const jitsi = sdk.Dependency.optional('jitsi', {
  description: i18n('Hosts the video calls linked from appointments'),
  metadata: {
    title: 'Jitsi Meet',
    icon: 'https://raw.githubusercontent.com/Start9Labs/jitsi-startos/master/icon.png',
  },
  versionRange: '*',
  kind: 'running',
  healthChecks: [],
  enabled: async ({ effects }) =>
    (await storeJson.read((s) => s.jitsi?.server).const(effects)) === 'local',
})

export const dependencies = sdk.Dependencies.of().addDependency(jitsi)
