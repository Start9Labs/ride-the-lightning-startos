import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.15.18:1',
  releaseNotes: {
    en_US:
      'Ride The Lightning stops without waiting for a running health check to finish.',
    es_ES:
      'Ride The Lightning se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'Ride The Lightning wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'Ride The Lightning zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'Ride The Lightning s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
