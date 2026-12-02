import type { ConsentState } from '@/types/privacy';
import type { TrackingCategory, TrackingConfig, TrackingScript } from '@/types/tracking';
import { buildScript } from '@/lib/tracking/presets';
import { getInactiveReason, type InactiveReason } from '@/lib/tracking/targeting';

export type SyncContext = {
  pathname: string;
  consent: ConsentState;
  ua?: string;
  now?: Date;
};

export type BlockedScript = {
  script: TrackingScript;
  reason: InactiveReason;
};

export type SyncResult = {
  injectedIds: string[];
  blocked: BlockedScript[];
};

/**
 * DOM side of the tracking runtime: decides which scripts may load and keeps
 * the injected tags in sync. Each script can produce up to two elements
 * (external loader + inline config), tracked together under the script id.
 */
export class TrackingInjector {
  private injected = new Map<string, HTMLScriptElement[]>();
  private categories = new Set<TrackingCategory>();
  private lastBodyStart: HTMLScriptElement | null = null;

  sync(config: TrackingConfig, context: SyncContext): SyncResult {
    if (typeof document === 'undefined') return { injectedIds: [], blocked: [] };

    const active: TrackingScript[] = [];
    const blocked: BlockedScript[] = [];
    for (const script of config.scripts) {
      const reason = getInactiveReason(script, {
        pathname: context.pathname,
        consent: context.consent,
        ua: context.ua,
        now: context.now,
      });
      if (reason) blocked.push({ script, reason });
      else active.push(script);
    }

    const activeIds = new Set(active.map((script) => script.id));
    for (const id of Array.from(this.injected.keys())) {
      if (!activeIds.has(id)) this.remove(id);
    }

    active
      .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))
      .forEach((script) => this.inject(script));

    return { injectedIds: Array.from(this.injected.keys()), blocked };
  }

  getInjectedIds(): string[] {
    return Array.from(this.injected.keys());
  }

  getLoadedCategories(): Set<TrackingCategory> {
    return new Set(this.categories);
  }

  reset(): void {
    for (const id of Array.from(this.injected.keys())) this.remove(id);
    this.categories.clear();
    this.lastBodyStart = null;
  }

  private remove(id: string): void {
    const elements = this.injected.get(id);
    elements?.forEach((element) => element.remove());
    this.injected.delete(id);
    if (this.lastBodyStart && !document.body.contains(this.lastBodyStart)) {
      this.lastBodyStart = null;
    }
  }

  private anchorForBodyStart(): Node | null {
    if (this.lastBodyStart && document.body.contains(this.lastBodyStart)) {
      return this.lastBodyStart.nextSibling;
    }
    return document.body.firstChild;
  }

  private attach(element: HTMLScriptElement, placement: TrackingScript['placement']): void {
    if (placement === 'head') {
      document.head.appendChild(element);
      return;
    }
    if (placement === 'body_start') {
      document.body.insertBefore(element, this.anchorForBodyStart());
      this.lastBodyStart = element;
      return;
    }
    document.body.appendChild(element);
  }

  private inject(script: TrackingScript): void {
    if (this.injected.has(script.id)) return;
    const built = buildScript(script);
    if (!built.src && !built.code) return;

    const elements: HTMLScriptElement[] = [];
    try {
      if (built.src) {
        const external = document.createElement('script');
        external.src = built.src;
        if (built.async) external.async = true;
        if (built.defer) external.defer = true;
        external.dataset.trackingId = script.id;
        Object.entries(built.attributes ?? {}).forEach(([name, value]) => external.setAttribute(name, value));
        this.attach(external, script.placement);
        elements.push(external);
      }

      if (built.code) {
        const inline = document.createElement('script');
        // textContent (never innerHTML) keeps a `</script>` inside custom code
        // from breaking the document.
        inline.textContent = built.code;
        inline.dataset.trackingId = script.id;
        this.attach(inline, script.placement);
        elements.push(inline);
      }

      if (elements.length > 0) {
        this.injected.set(script.id, elements);
        this.categories.add(script.consent_category);
      }
    } catch {
      elements.forEach((element) => element.remove());
    }
  }
}
