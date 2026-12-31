import { setJitsiServer } from '../actions/setJitsiServer'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { localJitsiUrls } from '../utils'

const replayId = 'jitsi-address-gone'

export const watchJitsiAddress = sdk.setupOnInit(async (effects) => {
  const jitsi = await storeJson.read((s) => s.jitsi).const(effects)
  if (
    jitsi?.server !== 'local' ||
    (await localJitsiUrls(effects).const()).includes(jitsi.url)
  ) {
    await sdk.action.clearTask(effects, replayId)
    return
  }
  await sdk.action.createOwnTask(effects, setJitsiServer, 'important', {
    replayId,
    // Only the watcher clears the task automatically.
    when: { condition: 'input-not-matches', once: false },
    input: { kind: 'partial', accept: [], set: {} },
    reason: i18n(
      'Jitsi no longer has the address used in video call links. Choose another.',
    ),
  })
})
