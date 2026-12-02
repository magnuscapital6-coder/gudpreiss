# Scripts & Tracking — Benutzerhandbuch

Ce guide décrit la gestion des scripts de tracking dans GudPreiss. L'interface d'administration est en allemand ; ce document reprend les termes affichés à l'écran.

## 1. Accès

- Öffnen Sie `/admin/scripts` oder klicken Sie im Admin-Menü auf **Scripts & Tracking**.
- Zugriff haben **Administratoren und Manager** (`admin` / `manager`).
- Zum Speichern muss `SUPABASE_SERVICE_ROLE_KEY` auf dem Server konfiguriert sein. Lesen ist öffentlich möglich, Schreiben nicht.
- Die Konfiguration liegt in der Tabelle `settings` unter dem Schlüssel `tracking_config`. Es ist keine SQL-Migration nötig.
- Änderungen werden mit einer Version geprüft. Speichert eine zweite Person gleichzeitig, erscheint ein Konflikt und die aktuelle Version wird neu geladen.

## 2. Consent-Kategorien

Jedes Script ist genau einer Kategorie zugeordnet. Es wird **erst nach Einwilligung** geladen.

| Kategorie | Zweck | Typische Anbieter |
| --- | --- | --- |
| `necessary` | Technisch notwendig, immer aktiv | Eigene Funktionen ohne Tracking |
| `preferences` | Einstellungen und Komfort | Präferenz-Cookies |
| `statistics` | Reichweitenmessung | GA4, Microsoft Clarity, Hotjar |
| `marketing` | Werbung und Conversion | Google Ads, GTM, Meta, TikTok, LinkedIn, Pinterest, Snapchat |
| `personalization_ai` | Personalisierung / KI | personalisierte Empfehlungen |

Zusätzlich wird **Google Consent Mode v2** gesetzt:

- Standardmäßig sind `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` und `personalization_storage` auf `denied`.
- `functionality_storage` und `security_storage` bleiben `granted`.
- Bei jeder Consent-Änderung wird ein `consent update` in den DataLayer geschrieben.
- Wird eine bereits geladene Kategorie widerrufen, lädt die Seite einmal neu, damit das Tag nicht weiterläuft. Ein Tag kann technisch nicht nachträglich „entladen“ werden.

## 3. Script hinzufügen

1. Auf **Script hinzufügen** klicken.
2. Anbieter auswählen, z. B.:
   - **Google Analytics 4** (`G-…`)
   - **Google Ads** (`AW-…`)
   - **Google Tag Manager** (`GTM-…`)
   - **Meta Pixel**, **TikTok Pixel**, **LinkedIn Insight**, **Microsoft Clarity**, **Hotjar**, **Pinterest Tag**, **Snapchat Pixel**
   - **Eigenes HTML/JavaScript** oder **Externes Script**
3. Pflichtfelder ausfüllen. Die Vorschau zeigt den erzeugten Code.
4. Platzierung, Consent-Kategorie, Geräte, Seiten und optional den Zeitraum festlegen.
5. Script aktivieren und speichern.

Unterstützte Platzierungen:

- `head` — im `<head>`.
- `body_start` — am Anfang des `<body>`.
- `body_end` — am Ende des `<body>`.

Die Reihenfolge lässt sich in der Tabelle mit den Pfeiltasten ändern. Innerhalb einer Platzierung werden Scripts nach `order` geladen.

## 4. Seiten-Targeting

Muster werden als Glob angegeben, eine Zeile pro Muster:

- `*` entspricht **einem** Pfadsegment.
- `**` entspricht **beliebig vielen** Segmenten.
- `/checkout/**` trifft auch `/checkout`.
- `/shop/*` trifft `/shop/e-bike`, aber nicht `/shop/e-bike/zubehoer`.

Modi:

- **Alle Seiten** — keine Einschränkung.
- **Nur diese Seiten** — Script lädt nur bei Treffern.
- **Außer diesen Seiten** — Script lädt überall außer bei Treffern.

Beispiele:

```text
/checkout/**
/checkout/success
/shop/**
```

Zusätzlich kann ein Script auf **Desktop**, **Tablet**, **Mobil** oder **alle Geräte** beschränkt und mit einem Start-/Enddatum versehen werden. Datumsangaben werden als UTC-ISO-Zeit gespeichert.

## 5. Ereignisse und Ziele

Im Tab **Ereignisse** stehen sechs normalisierte Ereignisse zur Verfügung:

- `purchase`
- `add_to_cart`
- `begin_checkout`
- `view_item`
- `sign_up`
- `generate_lead`

Für jedes Ereignis können mehrere Ziele hinterlegt werden:

- **Google Analytics 4** — sendet ein `gtag('event', …)`.
- **Google Ads** — benötigt ein Ziel im Format `AW-…/Label`.
- **Meta Pixel** — sendet das passende Standard-Event, z. B. `Purchase`.
- **TikTok Pixel** — sendet `CompletePayment`, `AddToCart` usw.
- **LinkedIn Insight** — sendet eine Conversion-ID.
- **Custom / DataLayer** — nur DataLayer-Push und Browser-Event.

Ein verknüpftes Script bestimmt die Consent-Kategorie. Ohne Verknüpfung gilt `marketing`. Der Event-Name kann pro Ziel überschrieben werden. Zusätzliche Parameter werden als JSON-Objekt gepflegt und müssen gültig sein.

Wichtig:

- `purchase` wird pro `transaction_id` in der Session dedupliziert.
- Es werden **keine personenbezogenen Daten** (E-Mail, Telefon, Adresse) an die Ziele übergeben.
- Ein Ereignis wird nur gesendet, wenn das Ziel aktiv ist **und** die Consent-Kategorie freigegeben wurde.

## 6. Debug-Panel

Öffnen Sie eine Storefront-Seite mit:

```text
?tracking_debug=1
```

Das Panel unten rechts zeigt:

- den aktuellen Pfad,
- den Consent-Status pro Kategorie,
- konfigurierte Scripts und ob sie geladen, blockiert oder inaktiv sind,
- den Grund der Blockierung (`consent`, `page`, `device`, `schedule`, `disabled`),
- die zuletzt ausgelösten Ereignisse,
- einen Button, um den DataLayer in der Browser-Konsole auszugeben.

Das Panel wird auf `/admin/**` nie gerendert.

## 7. Eigenes Conversion-Event senden

Nach dem Laden der Storefront steht folgende öffentliche API bereit:

```js
window.gudpreissTracking.track('generate_lead', {
  value: 49.9,
  currency: 'EUR',
  method: 'contact_form',
});
```

oder mit dem nativen Browser-Event:

```js
window.dispatchEvent(
  new CustomEvent('gudpreiss:tracking', {
    detail: {
      event: 'generate_lead',
      payload: { value: 49.9, currency: 'EUR' },
    },
  })
);
```

Beide Wege nutzen dieselben Ziele, Consent-Regeln und die Deduplizierung für `purchase`. Für benutzerdefinierte Ereignisnamen, die nicht in der Liste stehen, bleibt der DataLayer-Push verfügbar; die Vendor-Zuordnung ist dann manuell.

## 8. Import und Export

- **Export** lädt die komplette Konfiguration als `tracking-config-YYYY-MM-DD.json` herunter.
- **Import** liest eine JSON-Datei, validiert sie vollständig und zeigt die Anzahl der Scripts/Ereignisse an.
- Ungültige Dateien werden nie übernommen.
- Der Import ersetzt Scripts und Ereignisse, nicht aber die Audit-Historie der aktuellen Installation.
- IDs müssen eindeutig sein. Bei einem Konflikt schlägt die Validierung fehl.

## 9. Journal

Der Tab **Journal** zeigt die letzten 200 Änderungen:

- Zeitpunkt
- Akteur (E-Mail des Admin/Managers)
- Aktion (`Erstellt`, `Geändert`, `Gelöscht`, `Dupliziert`, `Importiert`, `Sortiert`, `Aktiviert/Deaktiviert`)
- Ziel und Zusammenfassung

Das Journal ist hilfreich, um Änderungen nachzuvollziehen und Fehler schneller zu finden.

## 10. Sicherheit

- **Niemals Passwörter, API-Secrets, Tokens oder personenbezogene Daten in Scripts hinterlegen.** Der Code ist für alle Besucher sichtbar.
- Custom-Scripts werden unverändert im Browser ausgeführt. Prüfen Sie eingefügten Code vor dem Aktivieren.
- Externe Scripts müssen über `https://` oder einen relativen Pfad geladen werden. `http://` und protokollrelative URLs (`//…`) werden abgelehnt.
- Für die serverseitige Speicherung ist der Service-Role-Key erforderlich. Er darf nie an den Browser ausgeliefert werden.
- Vor dem Aktivieren von Marketing-Tags die Datenschutzerklärung und die Einwilligungs-Lösung prüfen.

## 11. Technische Hinweise

- Konfiguration: `src/types/tracking.ts`
- Validierung: `src/lib/tracking/schema.ts`
- Persistenz und Cache: `src/lib/tracking/store.ts`, `src/lib/tracking/store-cache.ts`
- Injection und Consent Mode: `src/lib/tracking/events.ts`, `src/lib/tracking/inject.ts`, `src/components/tracking/TrackingRuntime.tsx`
- Admin-API: `src/app/api/admin/tracking/route.ts`
- Admin-Oberfläche: `src/app/admin/scripts/page.tsx`
- Cache-Tag: `tracking-config`; nach dem Speichern wird er invalidiert.
- Lesen ist öffentlich, Schreiben nur mit Service Role. Es gibt keine neue SQL-Migration.
