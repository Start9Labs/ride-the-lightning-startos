import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_0_15_8_9 } from './v0.15.8_9'
import { v_0_15_8_10 } from './v0.15.8_10'
import { v_0_15_13_1 } from './v0.15.13_1'
import { v_0_15_17_1 } from './v0.15.17_1'

export const versionGraph = VersionGraph.of({
  current,
  other: [v_0_15_8_9, v_0_15_8_10, v_0_15_13_1, v_0_15_17_1],
})
