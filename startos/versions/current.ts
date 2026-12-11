import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.15.18:2',
  releaseNotes: {
    en_US:
      'RTL picks up a new credential from the LND or Core Lightning on this server without you restarting it.',
    es_ES:
      'RTL empieza a usar una nueva credencial del LND o Core Lightning de este servidor sin que tenga que reiniciarlo.',
    de_DE:
      'RTL übernimmt eine neue Zugangsberechtigung des LND oder Core Lightning auf diesem Server, ohne dass Sie es neu starten müssen.',
    pl_PL:
      'RTL zaczyna korzystać z nowego poświadczenia LND lub Core Lightning z tego serwera bez konieczności ponownego uruchamiania.',
    fr_FR:
      'RTL prend en compte un nouvel identifiant du LND ou du Core Lightning de ce serveur sans que vous ayez à le redémarrer.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
