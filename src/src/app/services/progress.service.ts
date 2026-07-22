import { Injectable, signal, computed, effect } from '@angular/core';
import { STAGES } from '../data/stages';
import { CollectibleType } from '../models';

/**
 * Tracks which collectibles the player has checked off.
 *
 * Storage choice: localStorage. Checklist state is a small set of ids that
 * must persist across sessions on the same device with no expiry — exactly
 * what localStorage is for. It's synchronous (no async plumbing) and simple.
 * The state is mirrored into an Angular signal so the whole UI stays reactive.
 *
 * NOTE: localStorage is scoped to the page ORIGIN (scheme + host + PORT). If a
 * dev server serves the app on a different port between runs, the browser sees
 * a different origin and the old progress is not visible. The dev port is
 * therefore pinned to 4200 in angular.json, and `exportBackup`/`restore` let
 * users keep an origin-independent backup file.
 */
@Injectable({ providedIn: 'root' })
export class ProgressService
{
  private static readonly STORAGE_KEY = 'sme-progress-v1';

  /** Set of collected collectible ids. */
  private readonly _collected = signal<Set<string>>(this.load());
  readonly collected = this._collected.asReadonly();

  constructor()
  {
    // Persist automatically whenever the set changes.
    effect(() => this.save(this._collected()));
  }

  isCollected(id: string): boolean
  {
    return this._collected().has(id);
  }

  toggle(id: string): void
  {
    const next = new Set(this._collected());
    if (next.has(id))
    {
      next.delete(id);
    }
    else
    {
      next.add(id);
    }
    this._collected.set(next);
  }

  set(id: string, value: boolean): void
  {
    const next = new Set(this._collected());
    if (value)
    {
      next.add(id);
    }
    else
    {
      next.delete(id);
    }
    this._collected.set(next);
  }

  /** Clear all progress (used by the "Reset" button). */
  resetAll(): void
  {
    this._collected.set(new Set());
  }

  /** All collected ids, for exporting a backup. */
  snapshot(): string[]
  {
    return [...this._collected()];
  }

  /**
   * Replace progress from a backup (imported file). Accepts the JSON produced by
   * `exportBackup` (either a bare array or an object with a `collected` array).
   * Returns the number of ids restored, or -1 if the input was invalid.
   */
  restore(json: string): number
  {
    try
    {
      const parsed = JSON.parse(json) as unknown;
      const arr = Array.isArray(parsed)
        ? parsed
        : (parsed as { collected?: unknown }).collected;
      if (!Array.isArray(arr) || !arr.every((x) => typeof x === 'string'))
      {
        return -1;
      }
      this._collected.set(new Set(arr as string[]));
      return arr.length;
    }
    catch
    {
      return -1;
    }
  }

  /** A JSON backup string with a small header, for downloading. */
  exportBackup(): string
  {
    return JSON.stringify(
      { app: 'super-mario-eclipse', version: 1, collected: this.snapshot() },
      null,
      2,
    );
  }

  // ── Aggregate counts, computed once from the data + collected set ──────────

  private readonly allIds = STAGES.flatMap((s) => s.collectibles.map((c) => c.id));

  private readonly idType = new Map<string, CollectibleType>(
    STAGES.flatMap((s) => s.collectibles.map((c) => [c.id, c.type] as const)),
  );

  readonly totalCount = this.allIds.length;
  readonly shineTotal = this.allIds.filter((id) => this.idType.get(id) === 'shine').length;
  readonly blueCoinTotal = this.allIds.filter((id) => this.idType.get(id) === 'blue-coin').length;

  readonly collectedCount = computed(() =>
  {
    const set = this._collected();
    return this.allIds.filter((id) => set.has(id)).length;
  });

  readonly shineCollected = computed(() =>
  {
    const set = this._collected();
    return this.allIds.filter((id) => set.has(id) && this.idType.get(id) === 'shine').length;
  });

  readonly blueCoinCollected = computed(() =>
  {
    const set = this._collected();
    return this.allIds.filter((id) => set.has(id) && this.idType.get(id) === 'blue-coin').length;
  });

  readonly percentComplete = computed(() =>
  {
    if (this.totalCount === 0)
    {
      return 0;
    }
    return Math.round((this.collectedCount() / this.totalCount) * 100);
  });

  /** Collected count for a single stage. */
  stageCollected(stageId: string): number
  {
    const stage = STAGES.find((s) => s.id === stageId);
    if (!stage)
    {
      return 0;
    }
    const set = this._collected();
    return stage.collectibles.filter((c) => set.has(c.id)).length;
  }

  // ── Persistence ────────────────────────────────────────────────────────────

  private load(): Set<string>
  {
    try
    {
      const raw = localStorage.getItem(ProgressService.STORAGE_KEY);
      if (!raw)
      {
        return new Set();
      }
      const arr = JSON.parse(raw) as string[];
      return new Set(Array.isArray(arr) ? arr : []);
    }
    catch
    {
      return new Set();
    }
  }

  private save(set: Set<string>): void
  {
    try
    {
      localStorage.setItem(ProgressService.STORAGE_KEY, JSON.stringify([...set]));
    }
    catch
    {
      // Storage full or unavailable (e.g. private mode) — fail silently.
    }
  }
}
