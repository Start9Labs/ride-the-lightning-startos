import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.15.18:0',
  releaseNotes: {
    en_US: `Updated Ride The Lightning to 0.15.18. Reload any RTL tab left open from before the update: it cannot switch nodes or receive live updates until reloaded.

**Features**

- LND: cancel an invoice from the Actions menu of the invoices table
- Fees are shown in sats instead of millisats

**Fixes**

- A login lasts at most one day, and logging out or changing the password ends the session in every browser
- Live updates reconnect by themselves after a dropped connection
- 2FA can be turned on when RTL is opened over plain http
- LND: a wallet restored from a seed shows its on-chain funds
- Monthly reports work in months with a daylight-saving change
- Core Lightning and Eclair: fixes to liquidity leases, Bump Fee and channel details

[Full release notes](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.18)`,
    es_ES: `Ride The Lightning actualizado a 0.15.18. Recargue cualquier pestaña de RTL abierta desde antes de la actualización: no puede cambiar de nodo ni recibir actualizaciones en vivo hasta recargarla.

**Novedades**

- LND: cancele una factura desde el menú Actions de la tabla de facturas
- Las comisiones se muestran en sats en lugar de milisats

**Correcciones**

- Un inicio de sesión dura como máximo un día, y cerrar sesión o cambiar la contraseña termina la sesión en todos los navegadores
- Las actualizaciones en vivo se reconectan solas tras una conexión perdida
- La 2FA se puede activar cuando RTL se abre por http sin cifrar
- LND: una billetera restaurada desde una semilla muestra sus fondos on-chain
- Los informes mensuales funcionan en meses con cambio de horario
- Core Lightning y Eclair: correcciones en arrendamientos de liquidez, Bump Fee y detalles de canal

[Notas completas](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.18)`,
    de_DE: `Ride The Lightning auf 0.15.18 aktualisiert. Laden Sie jeden RTL-Tab neu, der seit vor dem Update geöffnet ist: Er kann bis zum Neuladen weder Knoten wechseln noch Live-Updates empfangen.

**Neu**

- LND: eine Rechnung über das Actions-Menü der Rechnungstabelle stornieren
- Gebühren werden in Sats statt in Millisats angezeigt

**Fehlerbehebungen**

- Eine Anmeldung hält höchstens einen Tag, und Abmelden oder eine Passwortänderung beendet die Sitzung in jedem Browser
- Live-Updates verbinden sich nach einem Verbindungsabbruch selbst neu
- 2FA lässt sich einschalten, wenn RTL über unverschlüsseltes http geöffnet ist
- LND: eine aus einem Seed wiederhergestellte Wallet zeigt ihr On-Chain-Guthaben
- Monatsberichte funktionieren in Monaten mit Zeitumstellung
- Core Lightning und Eclair: Korrekturen an Liquiditäts-Leases, Bump Fee und Kanaldetails

[Vollständige Versionshinweise](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.18)`,
    pl_PL: `Zaktualizowano Ride The Lightning do 0.15.18. Odśwież każdą kartę RTL otwartą przed aktualizacją: do czasu odświeżenia nie może przełączać węzłów ani odbierać aktualizacji na żywo.

**Nowości**

- LND: anuluj fakturę z menu Actions w tabeli faktur
- Opłaty są pokazywane w satach zamiast w milisatach

**Poprawki**

- Logowanie trwa najwyżej jeden dzień, a wylogowanie lub zmiana hasła kończy sesję w każdej przeglądarce
- Aktualizacje na żywo same łączą się ponownie po zerwanym połączeniu
- 2FA można włączyć, gdy RTL jest otwarty przez nieszyfrowane http
- LND: portfel przywrócony z seeda pokazuje swoje środki on-chain
- Raporty miesięczne działają w miesiącach ze zmianą czasu
- Core Lightning i Eclair: poprawki dzierżaw płynności, Bump Fee i szczegółów kanału

[Pełne informacje o wydaniu](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.18)`,
    fr_FR: `Ride The Lightning mis à jour vers 0.15.18. Rechargez tout onglet RTL ouvert depuis avant la mise à jour : il ne peut ni changer de nœud ni recevoir de mises à jour en direct tant qu'il n'est pas rechargé.

**Nouveautés**

- LND : annulez une facture depuis le menu Actions du tableau des factures
- Les frais sont affichés en sats au lieu de millisats

**Corrections**

- Une connexion dure au plus un jour, et la déconnexion ou un changement de mot de passe met fin à la session dans tous les navigateurs
- Les mises à jour en direct se reconnectent d'elles-mêmes après une coupure
- La 2FA peut être activée quand RTL est ouvert en http non chiffré
- LND : un portefeuille restauré depuis une seed affiche ses fonds on-chain
- Les rapports mensuels fonctionnent les mois de changement d'heure
- Core Lightning et Eclair : corrections des locations de liquidité, de Bump Fee et des détails de canal

[Notes de version complètes](https://github.com/Ride-The-Lightning/RTL/releases/tag/v0.15.18)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
