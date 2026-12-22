import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.15.19:0',
  releaseNotes: {
    en_US: `Updated Ride The Lightning to 0.15.19.

- New: receive payments to BOLT 12 offers on LND 0.22.0
- New: set up Easy Autoloop from the Loop page
- Fixed: Loop Out swaps failing on a prepay fee limit that was too low
- Fixed: LND invoices not shown as paid, and hold invoices not shown as accepted

If you customised the Loop table, add the new "Started By" column under Node Config > Page Layout.

[Full release notes](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.19)`,
    es_ES: `Ride The Lightning actualizado a 0.15.19.

- Nuevo: recibir pagos a ofertas BOLT 12 en LND 0.22.0
- Nuevo: configurar Easy Autoloop desde la página de Loop
- Corregido: los intercambios Loop Out fallaban por un límite de comisión de prepago demasiado bajo
- Corregido: las facturas de LND no aparecían como pagadas y las facturas retenidas no aparecían como aceptadas

Si personalizó la tabla de Loop, añada la nueva columna "Started By" en Node Config > Page Layout.

[Notas de la versión completas](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.19)`,
    de_DE: `Ride The Lightning auf 0.15.19 aktualisiert.

- Neu: Zahlungen an BOLT-12-Angebote mit LND 0.22.0 empfangen
- Neu: Easy Autoloop auf der Loop-Seite einrichten
- Behoben: Loop-Out-Swaps schlugen wegen eines zu niedrigen Prepay-Gebührenlimits fehl
- Behoben: LND-Rechnungen wurden nicht als bezahlt und Hold-Rechnungen nicht als akzeptiert angezeigt

Falls Sie die Loop-Tabelle angepasst haben, fügen Sie die neue Spalte "Started By" unter Node Config > Page Layout hinzu.

[Vollständige Versionshinweise](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.19)`,
    pl_PL: `Zaktualizowano Ride The Lightning do wersji 0.15.19.

- Nowość: odbieranie płatności na oferty BOLT 12 w LND 0.22.0
- Nowość: konfiguracja Easy Autoloop ze strony Loop
- Naprawiono: swapy Loop Out kończyły się niepowodzeniem z powodu zbyt niskiego limitu opłaty za przedpłatę
- Naprawiono: faktury LND nie były oznaczane jako opłacone, a faktury wstrzymane jako zaakceptowane

Jeśli dostosowano tabelę Loop, dodaj nową kolumnę "Started By" w Node Config > Page Layout.

[Pełne informacje o wydaniu](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.19)`,
    fr_FR: `Ride The Lightning mis à jour vers la version 0.15.19.

- Nouveau : recevoir des paiements sur des offres BOLT 12 avec LND 0.22.0
- Nouveau : configurer Easy Autoloop depuis la page Loop
- Corrigé : les swaps Loop Out échouaient à cause d’une limite de frais de prépaiement trop basse
- Corrigé : les factures LND n’apparaissaient pas comme payées, ni les factures retenues comme acceptées

Si vous avez personnalisé le tableau Loop, ajoutez la nouvelle colonne « Started By » sous Node Config > Page Layout.

[Notes de version complètes](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.19)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
