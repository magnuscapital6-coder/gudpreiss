# Gestionnaire de scripts & tracking — Design

Date : 2026-12-02
Statut : en revue avant plan d'implémentation
Périmètre : dashboard admin GudPreiss + injection storefront

## 1. Contexte

Le storefront n'a aujourd'hui aucun moyen d'ajouter un tag sans modifier le code :
GA4, Google Ads, GTM, Meta Pixel, TikTok, LinkedIn, Clarity, Hotjar, scripts
custom, etc. passeraient tous par un commit + un redéploiement.

L'objectif est un écosystème complet, administrable depuis le dashboard, qui
permet d'ajouter, activer, cibler et ordonner des scripts sans toucher au code,
tout en respectant le CMP DSGVO existant (`src/lib/privacy/consent-store.ts`)
et Google Consent Mode v2.

Contraintes structurantes du projet :

- Next.js 14.2 App Router, React 18, TypeScript, Tailwind.
- Le storefront est rendu statiquement ; on ne veut pas le rendre dynamique.
- La config runtime existe déjà dans la table `settings` (clé/valeur JSON,
  lecture publique, écriture service-role).
- Le dashboard admin est en allemand ; la nouvelle page suivra cette langue.
- Aucune migration SQL ne doit être nécessaire.

## 2. Objectifs

1. CRUD complet de scripts depuis `/admin/scripts`, sans redéploiement.
2. Presets pour les principaux vendors + scripts custom (inline et externe).
3. Placements `head`, début de `<body>`, fin de `<body>`.
4. Ciblage par page, appareil, planification, ordre, activation.
5. Blocage par catégorie de consentement + Google Consent Mode v2.
6. Événements e-commerce normalisés (`purchase`, `add_to_cart`,
   `begin_checkout`, `view_item`, `sign_up`, `generate_lead`) envoyés aux
   destinations configurées.
7. Import/export JSON, journal d'audit, panneau de debug.
8. Aucune régression si la config est absente, invalide ou si la base est
   indisponible.

## 3. Non-objectifs V1

- GTM server-side / tagging server.
- Remplacement du CMP ou scan automatique des cookies.
- Éditeur visuel de tags au-delà des presets.
- A/B testing.
- Balises `<meta>` de vérification garanties côté HTML brut. Les scripts étant
  injectés après hydratation, une méta injectée côté client ne doit pas être
  utilisée pour une vérification de propriété. Un lot ultérieur pourra ajouter
  du markup `head` rendu côté serveur.
- `<noscript>` GTM : sans JavaScript le runtime ne tourne pas ; il n'est pas
  injecté en V1.

## 4. Architecture retenue

**Config serveur mise en cache + runtime client.**

```
Requête page
  └─ root layout (server)
       ├─ getTrackingConfig()  ← unstable_cache(tag: tracking-config)
       └─ <TrackingRuntime config={config} />
             ├─ lit le consentement (localStorage/cookie)
             ├─ évalue pages / appareil / planning
             ├─ injecte les scripts autorisés dans head/body
             └─ écoute consentement + navigation + événements
```

Pourquoi ce choix :

- Pas de requête réseau supplémentaire : la config voyage dans le payload RSC.
- Les pages restent statiques : `unstable_cache` évite de rendre le layout
  dynamique.
- Invalidation immédiate après sauvegarde admin via `revalidateTag`.
- Le ciblage par page est évalué côté client avec `usePathname()`, ce qui est
  nécessaire car le root layout ne connaît pas l'URL courante.
- Séparation nette entre stockage, génération des snippets, ciblage, consentement
  et événements.

Compromis assumé : les scripts se chargent après hydratation. C'est le
comportement standard d'un CMP consent-first et cela n'affecte pas le SEO.

Alternatives écartées :

- **Fetch public côté client** : requête supplémentaire par page, chargement
  plus tardif.
- **Table SQL dédiée** : migration, RLS et code supplémentaires pour une donnée
  qui reste une configuration JSON.

## 5. Modèle de données

Fichier : `src/types/tracking.ts`.

```ts
export type TrackingVendor =
  | 'ga4'
  | 'google_ads'
  | 'gtm'
  | 'meta_pixel'
  | 'tiktok_pixel'
  | 'linkedin_insight'
  | 'microsoft_clarity'
  | 'hotjar'
  | 'pinterest_tag'
  | 'snapchat_pixel'
  | 'custom_html'
  | 'custom_external';

export type TrackingPlacement = 'head' | 'body_start' | 'body_end';
export type TrackingDevice = 'all' | 'desktop' | 'tablet' | 'mobile';
export type TrackingPageMode = 'all' | 'include' | 'exclude';
export type TrackingCategory =
  | 'necessary'
  | 'preferences'
  | 'statistics'
  | 'marketing'
  | 'personalization_ai';

export type TrackingPageRule = {
  mode: TrackingPageMode;
  patterns: string[]; // glob : * = un segment, ** = tout
};

export type TrackingScript = {
  id: string;                       // `scr_` + random
  name: string;
  enabled: boolean;
  vendor: TrackingVendor;
  placement: TrackingPlacement;
  consent_category: TrackingCategory;
  pages: TrackingPageRule;
  devices: TrackingDevice;
  schedule?: { from?: string; until?: string }; // ISO 8601
  order: number;
  settings: Record<string, string | boolean | number>;
  custom?: {
    code?: string;
    src?: string;
    async?: boolean;
    defer?: boolean;
    attributes?: Record<string, string>;
  };
  notes?: string;
  created_at: string;
  updated_at: string;
  created_by?: string;
};

export type EventDestinationVendor =
  | 'ga4'
  | 'google_ads'
  | 'meta_pixel'
  | 'tiktok_pixel'
  | 'linkedin_insight'
  | 'custom';

export type EventDestination = {
  id: string;
  vendor: EventDestinationVendor;
  script_id?: string;       // script vendor lie pour les IDs + consentement
  send_to?: string;         // Google Ads : AW-XXXX/LABEL
  event_name?: string;      // surcharge du nom d'événement vendor
  enabled: boolean;
};

export type EcommerceEventName =
  | 'purchase'
  | 'add_to_cart'
  | 'begin_checkout'
  | 'view_item'
  | 'sign_up'
  | 'generate_lead';

export type ConversionEvent = {
  id: string;               // `evt_` + random
  event: EcommerceEventName;
  enabled: boolean;
  destinations: EventDestination[];
  custom_params?: Record<string, string | number | boolean>;
  updated_at: string;
};

export type AuditEntry = {
  id: string;
  timestamp: string;
  actor: string;            // email admin/manager
  action: 'create' | 'update' | 'delete' | 'duplicate' | 'import' | 'reorder' | 'toggle';
  target: string;           // script/event name
  summary?: string;
};

export type TrackingConfig = {
  version: number;
  updated_at: string;
  scripts: TrackingScript[];
  events: ConversionEvent[];
  audit: AuditEntry[];
};

export const EMPTY_TRACKING_CONFIG: TrackingConfig = {
  version: 0,
  updated_at: '1970-01-01T00:00:00.000Z',
  scripts: [],
  events: [],
  audit: [],
};
```

Règles :

- `id` généré côté serveur (`crypto.randomUUID()` ou fallback).
- `order` entier, tri croissant, réassigné à la sauvegarde.
- `audit` limité aux 200 entrées les plus récentes.
- `scripts` limité à 50, `events` à 30.
- Code custom limité à 100 Ko par script et 500 Ko au total.
- `settings` ne contient que des scalaires ; pas de secret (tout est public).

## 6. Stockage

Aucune migration. Nouvelle clé dans `settings` :

```
key = 'tracking_config'
value_json = TrackingConfig
updated_at = now()
```

Accès :

- Lecture : client data (`getAdminClient()` en priorité pour éviter les limites
  RLS, sinon client anon public).
- Écriture : service role uniquement. Sans `SUPABASE_SERVICE_ROLE_KEY`, l'API
  renvoie une erreur explicite `SERVICE_ROLE_REQUIRED`.
- En cas d'erreur de lecture : `EMPTY_TRACKING_CONFIG`, log serveur, jamais
  d'exception qui casse le layout.

Ajout dans `src/lib/db/db-provider.ts` de deux helpers génériques, pour ne pas
exporter les clients Supabase :

```ts
export async function getSettingsValue<T>(key: string, fallback: T): Promise<T>;
export async function setSettingsValue<T>(key: string, value: T): Promise<void>;
```

`setSettingsValue` fait un `upsert({ key, value_json, updated_at })` avec
`onConflict: 'key'` via le client admin et lève une erreur claire si le service
role est absent.

Cache :

- `src/lib/tracking/store.ts` expose `getTrackingConfig()`.
- Root layout : `const tracking = await getTrackingConfigCached()`.
- `getTrackingConfigCached` = `unstable_cache(getTrackingConfig, ['tracking-config'], { tags: ['tracking-config'], revalidate: 300 })`.
- L'API admin appelle `revalidateTag('tracking-config')` après écriture.
- En développement, la revalidation peut nécessiter un refresh ; acceptable.

## 7. Presets et génération des snippets

Fichier : `src/lib/tracking/presets.ts`.

Chaque preset expose :

- `label` (allemand), `description`, `fields` (nom, type, requis, placeholder,
  regex), `build(script): InjectedScript`.

```ts
type InjectedScript = {
  src?: string;
  code?: string;
  async?: boolean;
  defer?: boolean;
  attributes?: Record<string, string>;
};
```

Presets V1 :

| Vendor | Champs | Comportement |
|---|---|---|
| `ga4` | `measurement_id` (`G-…`) | Charge `gtag.js`, `gtag('js')`, `gtag('config', id)` |
| `google_ads` | `conversion_id` (`AW-…`) | Charge `gtag.js`, `gtag('config', id)` ; le label de conversion est porté par l'événement |
| `gtm` | `container_id` (`GTM-…`) | Charge `gtm.js` et initialise `dataLayer` |
| `meta_pixel` | `pixel_id` (numérique) | `fbq('init')` + `fbq('track','PageView')` |
| `tiktok_pixel` | `pixel_id` | `ttq.load` + `ttq.page()` |
| `linkedin_insight` | `partner_id` | `_linkedin_partner_id` + `lintrk` |
| `microsoft_clarity` | `project_id` | snippet Clarity standard |
| `hotjar` | `site_id`, `version` (`6`) | snippet Hotjar standard |
| `pinterest_tag` | `tag_id` | `pintrk('load')` + `pintrk('page')` |
| `snapchat_pixel` | `pixel_id` | `snaptr('init')` + `snaptr('track','PAGE_VIEW')` |
| `custom_html` | `code` (textarea) | injecté tel quel via `textContent` |
| `custom_external` | `src`, `async`, `defer`, attributs | `<script src>` contrôlé |

Génération :

- Les snippets sont **générés à la volée** à partir de `settings`, jamais figés
  en base, pour bénéficier des corrections de template.
- Les scripts custom sont stockés tels quels dans `custom.code` / `custom.src`.
- Les champs requis ne sont validés strictement que pour un script
  `enabled: true`. Un script désactivé peut être enregistré incomplet (brouillon)
  et l'admin affiche un avertissement. Un script actif invalide est refusé avec
  un `400` explicite.
- `src` externe : HTTPS ou chemin relatif uniquement. Refus de `javascript:`,
  `data:` (sauf besoin explicite futur) et des URLs non parsables.
- L'injection utilise `document.createElement` + `textContent`, jamais
  `innerHTML`, donc un `</script>` dans le code ne casse pas le document.

## 8. Runtime d'injection

Fichier : `src/components/tracking/TrackingRuntime.tsx` (client).

Règles :

1. Ne rien faire sur `/admin` et `/api`.
2. Lire le consentement via `getStoredConsent()`.
3. Construire la liste des scripts :
   - `enabled === true`
   - page courante autorisée (`matchPageRule`)
   - appareil autorisé (`matchDevice`)
   - planning actif (`isScheduleActive`)
   - catégorie autorisée (`isConsentGranted`)
4. Trier par `order` croissant puis `name`.
5. Injecter dans le DOM selon `placement` :
   - `head` : `document.head.appendChild(el)`
   - `body_start` : insertion séquentielle en tête de `<body>` en conservant
     l'ordre (mémoriser le dernier nœud inséré et utiliser `nextSibling`, ou
     insérer dans l'ordre inverse)
   - `body_end` : `document.body.appendChild(el)`
6. Idempotence : chaque script injecté est mémorisé par `id` dans un `Map`.
   Aucun doublon, y compris en React Strict Mode.
7. Sur changement de route (`usePathname`) : recalculer. Les scripts qui ne
   correspondent plus sont retirés du DOM (au mieux) et marqués comme non
   injectés ; les nouveaux sont injectés.
8. Sur changement de consentement : recalculer. Si une catégorie précédemment
   accordée est révoquée et que des scripts de cette catégorie étaient chargés,
   retirer les balises puis recharger la page (`location.reload()`), avec un
   garde-fou anti-boucle en sessionStorage.
9. Toute erreur d'injection est catchée et loguée ; elle ne doit jamais casser
   l'application.
10. Le runtime installe les stubs de files d'attente avant tout chargement :
    `window.dataLayer`, `gtag`, `fbq`, `ttq`, `pintrk`, `snaptr` (uniquement si
    un vendor correspondant est configuré).

## 9. Consentement et Consent Mode v2

- Catégories mappées sur `ConsentState` :
  - `necessary` → toujours autorisé.
  - `preferences` → `state.preferences`.
  - `statistics` → `state.statistics`.
  - `marketing` → `state.marketing`.
  - `personalization_ai` → `state.personalization_ai`.
- Avant le premier tag Google, le runtime appelle :

```js
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500,
});
```

- À chaque changement, `gtag('consent', 'update', {...})` avec les catégories
  accordées.
- `src/lib/privacy/consent-store.ts` : `saveConsent` dispatche
  `window.dispatchEvent(new CustomEvent('gudpreiss:consent-changed', { detail: updated }))`.
- Le runtime écoute cet événement et l'événement `storage` (autres onglets).
- Les vendors non-Google ne sont chargés que si leur catégorie est accordée.
- Révocation : voir runtime §8.8.
- Le bandeau et la modale de préférences existants ne changent pas visuellement.

## 10. Événements e-commerce

Fichier : `src/lib/tracking/events.ts`.

API publique :

```ts
export function trackEcommerceEvent(
  event: EcommerceEventName,
  payload: EcommercePayload
): void;
```

Comportement :

1. Toujours pousser dans `window.dataLayer` :
   `dataLayer.push({ event, ...payload })`.
2. Émettre un `CustomEvent('gudpreiss:tracking', { detail: { event, payload } })`.
3. Pour chaque `ConversionEvent` activé correspondant :
   - vérifier le consentement de la destination (catégorie du `script_id` lié,
     sinon `marketing` par défaut) ;
   - appeler le vendor si son stub est présent :
     - GA4 : `gtag('event', event, payload)`
     - Google Ads : `gtag('event', 'conversion', { send_to, value, currency, transaction_id })`
     - Meta : `fbq('track', eventName, payload, { eventID })`
     - TikTok : `ttq.track(eventName, payload)`
     - LinkedIn : `lintrk('track', { conversion_id })`
     - Custom : uniquement le `CustomEvent` + `dataLayer`.
   - fusionner `custom_params`.
4. `purchase` : déduplication par `transaction_id` dans sessionStorage
   (`tracking:event:purchase:<id>`), et `eventID`/`event_id` commun pour la
   déduplication côté Meta/Google.
5. Si le vendor n'est pas encore chargé, l'événement reste dans `dataLayer` et
   dans la file du stub ; il sera traité au chargement.

Correspondance par défaut des noms d'événements vendor (surchargée par
`EventDestination.event_name`) :

| Interne | GA4 | Meta | TikTok |
|---|---|---|---|
| `purchase` | `purchase` | `Purchase` | `CompletePayment` |
| `add_to_cart` | `add_to_cart` | `AddToCart` | `AddToCart` |
| `begin_checkout` | `begin_checkout` | `InitiateCheckout` | `InitiateCheckout` |
| `view_item` | `view_item` | `ViewContent` | `ViewContent` |
| `sign_up` | `sign_up` | `CompleteRegistration` | `CompleteRegistration` |
| `generate_lead` | `generate_lead` | `Lead` | `SubmitForm` |

Payload normalisé :

```ts
type EcommerceItem = {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
  item_brand?: string;
  item_category?: string;
  item_variant?: string;
  sku?: string;
};

type EcommercePayload = {
  transaction_id?: string;
  value?: number;
  currency?: string;      // 'EUR'
  tax?: number;
  shipping?: number;
  coupon?: string;
  items?: EcommerceItem[];
  method?: string;        // sign_up
  event_id?: string;
};
```

Aucune donnée personnelle (email, nom, adresse, téléphone) n'est envoyée.

Branchements réels :

| Événement | Fichier | Moment |
|---|---|---|
| `add_to_cart` | `src/context/cart-context.tsx` | après ajout effectif d'un article |
| `begin_checkout` | `src/app/(store)/checkout/page.tsx` | au montage, une fois par panier (hash des items) |
| `view_item` | `src/app/(store)/shop/[slug]/page.tsx` | quand le produit est chargé, une fois par produit/session |
| `purchase` | `src/app/(store)/checkout/success/page.tsx` | quand une commande réelle avec articles et total > 0 est chargée |
| `sign_up` | non branché V1 | peut être émis manuellement via `window.gudpreissTracking.track('sign_up', {...})` |
| `generate_lead` | non branché V1 | idem |

`window.gudpreissTracking` expose :

```ts
window.gudpreissTracking = {
  track(event: string, payload?: Record<string, unknown>): void;
  getConsent(): ConsentState;
  getConfig(): TrackingConfig;
};
```

## 11. API admin

Fichier : `src/app/api/admin/tracking/route.ts`.

### GET

- Auth : `getServerSession()`, `isAdmin` (couvre admin + manager).
- Réponse : `{ success: true, config: TrackingConfig }`.
- `Cache-Control: no-store`.

### PUT

- Auth identique.
- Body : `{ config: TrackingConfig, expectedVersion: number, operation: AuditOperation }`.

```ts
type AuditOperation = {
  action: AuditEntry['action'];
  target: string;
  summary?: string;
};
```

L'UI fournit l'opération exacte (création, édition, suppression, duplication,
réordonnancement, import, toggle). Si elle est absente ou invalide, le serveur
calcule un résumé de diff (scripts ajoutés/retirés/modifiés) et utilise
`action: 'update'`.
- Validation Zod (`src/lib/tracking/schema.ts`) :
  - structure complète, vendors connus, catégories connues ;
  - limites de taille et de nombre ;
  - regex des IDs par vendor **si `enabled: true`** (un brouillon désactivé peut
    être incomplet) ;
  - `src` externe HTTPS/relatif ;
  - `pages.patterns` non vides si mode `include`/`exclude` ;
  - dates ISO valides.
- Concurrence : si `config.version !== expectedVersion`, réponse `409` avec la
  config courante.
- Sauvegarde :
  - `version = expectedVersion + 1` ;
  - `updated_at = now` ;
  - `audit` : ajout de l'entrée (acteur = email de session, action déduite) ;
  - `setSettingsValue('tracking_config', config)` ;
  - `revalidateTag('tracking-config')`.
- Réponse : `{ success: true, config }`.

Erreurs :

- `401` non authentifié.
- `403` rôle insuffisant.
- `400` payload invalide (détail des champs).
- `409` conflit de version.
- `500` / `SERVICE_ROLE_REQUIRED` si écriture impossible.

## 12. Interface admin

Route : `/admin/scripts`.
Entrée de navigation : « Scripts & Tracking », icône `Code2` ou `Braces`,
placée après « Marketing ».

Structure : header + 4 onglets.

### Onglet Scripts

- Cartes de synthèse : scripts actifs, bloqués par consentement, dernier
  update, erreurs de config.
- Tableau :
  - ordre (boutons haut/bas),
  - nom + vendor,
  - placement,
  - catégorie de consentement,
  - ciblage résumé (« Toutes les pages », « 3 pages incluses », …),
  - statut (actif/inactif),
  - actions : éditer, dupliquer, supprimer, tester.
- Bouton « Script hinzufügen ».
- Formulaire de création/édition (drawer ou modal large) :
  1. choix du vendor (grille de presets) ;
  2. champs dynamiques du preset ;
  3. placement, catégorie de consentement, pages, appareils, planning ;
  4. notes ;
  5. aperçu du snippet généré (lecture seule) ;
  6. activer/désactiver ;
  7. enregistrer.
- Suppression avec confirmation.
- Duplication : copie avec `(Kopie)` et `enabled: false`.
- Bouton « Test » : ouvre `/` avec `?tracking_debug=1` dans un nouvel onglet.

### Onglet Événements

- Liste des 6 événements standards.
- Pour chacun : activation, destinations (ajout/suppression), choix du script
  vendor lié, `send_to` Google Ads, nom d'événement vendor optionnel, paramètres
  custom JSON.
- Aperçu du payload normalisé.
- Indication « branché » / « manuel » pour chaque événement.

### Onglet Import / Export

- Export : téléchargement `tracking-config-YYYY-MM-DD.json`.
- Import : sélection de fichier, validation Zod, aperçu du diff (nombre de
  scripts/événements ajoutés/modifiés), confirmation, journal.
- L'import remplace la config (pas de fusion) et incrémente la version.

### Onglet Journal

- 200 dernières entrées : date, acteur, action, cible, résumé.
- Filtre par action.

### Panneau de debug

- Activé par `?tracking_debug=1`.
- Panneau flottant en bas à droite :
  - consentement courant ;
  - scripts configurés / chargés / bloqués (avec raison) ;
  - événements émis dans la session ;
  - bouton « DatenLayer anzeigen ».
- Aucune donnée secrète : uniquement des IDs publics déjà présents dans la page.
- Le panneau ne s'affiche jamais sur `/admin`.

### Langue et style

- Libellés en allemand, cohérents avec `/admin/config` et `/admin/settings`.
- Tailwind, cartes blanches, bordures `slate-200`, accent `emerald-600`,
  dark mode supporté.
- États vides explicites, toasts via `useToast()`.

## 13. Fichiers

Nouveaux :

```
src/types/tracking.ts
src/lib/tracking/presets.ts
src/lib/tracking/schema.ts
src/lib/tracking/store.ts
src/lib/tracking/targeting.ts
src/lib/tracking/events.ts
src/components/tracking/TrackingRuntime.tsx
src/components/tracking/TrackingDebugPanel.tsx
src/app/admin/scripts/page.tsx
src/app/admin/scripts/_components/ScriptForm.tsx
src/app/admin/scripts/_components/ScriptTable.tsx
src/app/admin/scripts/_components/EventsPanel.tsx
src/app/admin/scripts/_components/ImportExportPanel.tsx
src/app/admin/scripts/_components/AuditPanel.tsx
src/app/api/admin/tracking/route.ts
src/lib/tracking/__tests__/presets.test.ts
src/lib/tracking/__tests__/targeting.test.ts
src/lib/tracking/__tests__/events.test.ts
src/lib/tracking/__tests__/schema.test.ts
src/lib/tracking/__tests__/store.test.ts
```

Modifiés :

```
src/lib/db/db-provider.ts          (getSettingsValue / setSettingsValue)
src/app/layout.tsx                 (getTrackingConfigCached + <TrackingRuntime>)
src/app/admin/layout.tsx           (entrée de navigation)
src/lib/privacy/consent-store.ts   (événement consent-changed)
src/context/cart-context.tsx       (add_to_cart)
src/app/(store)/checkout/page.tsx  (begin_checkout)
src/app/(store)/shop/[slug]/page.tsx (view_item)
src/app/(store)/checkout/success/page.tsx (purchase)
```

## 14. Sécurité

- Écriture réservée aux rôles admin et manager (middleware + API).
- Validation Zod stricte côté serveur, jamais confiance au client.
- Les scripts custom sont du code arbitraire exécuté chez tous les visiteurs :
  - avertissement visible dans le formulaire ;
  - entrée d'audit systématique ;
  - ne jamais y mettre de secret (tout est public) ;
  - taille limitée.
- `src` externe : HTTPS ou relatif, pas de `javascript:`.
- Injection via `textContent`, pas de `innerHTML`, pas d'`eval` côté serveur.
- Aucune donnée personnelle dans les événements.
- CSP : il n'y en a pas aujourd'hui. Si une CSP est ajoutée plus tard, les
  domaines des vendors devront être allowlistés ; ce sera documenté dans le
  README ou un commentaire dédié.
- Si le service role est absent, l'admin reçoit une erreur explicite et le
  storefront continue avec une config vide.

## 15. Tests

Unitaires (Vitest) :

- `presets.test.ts` : snippet correct pour chaque vendor, échappement,
  validation des champs, script custom inline/externe.
- `targeting.test.ts` : glob `*`/`**`, include/exclude, appareil, planning,
  ordre.
- `events.test.ts` : payload purchase/add_to_cart, déduplication,
  consentement par destination, fusion `custom_params`, dataLayer.
- `schema.test.ts` : config valide, vendors inconnus, IDs invalides, tailles
  dépassées, conflit de version.
- `store.test.ts` : lecture fallback, écriture sans service role, version.

E2E (Playwright, si l'environnement le permet) :

- Un script marketing n'est pas chargé avant acceptation.
- Après « Alle akzeptieren », le script est injecté.
- Un `purchase` sur la page succès pousse un événement `dataLayer` et appelle
  `gtag` avec `transaction_id`.

Vérifications manuelles :

- `npm run typecheck`
- `npm run test:unit`
- `npm run build`
- création/édition/suppression d'un script dans l'admin
- revalidation après sauvegarde sans redéploiement

## 16. Critères d'acceptation

1. Un admin peut créer un script GA4 avec un ID, le voir apparaître dans
   l'aperçu, l'activer et le voir chargé sur le storefront sans redéploiement.
2. Un script `marketing` ne se charge pas tant que `marketing` n'est pas
   accordé ; après acceptation, il se charge sans reload.
3. Le Consent Mode v2 est `denied` par défaut et passe à `granted` pour les
   catégories acceptées.
4. Un script ciblé `/checkout/*` ne se charge pas sur `/shop`.
5. Un script planifié dans le futur ne se charge pas.
6. Une commande réelle déclenche un seul `purchase` avec `transaction_id`,
   `value`, `currency` et `items`, et le nombre d'articles est correct.
7. Une config absente ou une base indisponible ne casse aucune page.
8. Deux sauvegardes concurrentes renvoient un `409` et la seconde est invitée
   à recharger.
9. Le journal affiche qui a créé/modifié/supprimé quoi.
10. `npm run typecheck`, `npm run test:unit` et `npm run build` passent.

## 17. Livraison

**Lot 1 — Socle**
Types, helpers `settings`, store + cache, schéma Zod, presets, runtime,
consentement, API, page admin onglet Scripts, navigation.

**Lot 2 — Événements**
Moteur d'événements, branchements `add_to_cart`, `begin_checkout`, `view_item`,
`purchase`, onglet Événements, déduplication.

**Lot 3 — Finition**
Import/export, journal, panneau de debug, tests unitaires, vérifications
typecheck/build, documentation d'utilisation dans le README ou `docs/`.
