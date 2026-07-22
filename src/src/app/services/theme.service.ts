import { Injectable, computed, effect, signal } from '@angular/core';

/** User's theme choice. `auto` follows the operating-system preference. */
export type ThemePref = 'light' | 'dark' | 'auto';

/**
 * Applies a Bootstrap color mode (`data-bs-theme` on <html>) from the user's
 * choice, defaulting to `auto` (system). The choice persists in localStorage,
 * and `auto` reacts live to OS theme changes.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService
{
  private static readonly STORAGE_KEY = 'sme-theme';

  private readonly media = window.matchMedia('(prefers-color-scheme: dark)');

  /** What the user picked. */
  readonly preference = signal<ThemePref>(this.load());

  /** Whether the OS currently prefers dark (kept in sync with the media query). */
  private readonly systemDark = signal(this.media.matches);

  /** The theme actually applied right now: 'light' or 'dark'. */
  readonly resolved = computed<'light' | 'dark'>(() =>
  {
    const pref = this.preference();
    if (pref === 'auto')
    {
      return this.systemDark() ? 'dark' : 'light';
    }
    return pref;
  });

  constructor()
  {
    this.media.addEventListener('change', (e) => this.systemDark.set(e.matches));

    effect(() =>
    {
      document.documentElement.setAttribute('data-bs-theme', this.resolved());
      this.save(this.preference());
    });
  }

  set(pref: ThemePref): void
  {
    this.preference.set(pref);
  }

  private load(): ThemePref
  {
    try
    {
      const raw = localStorage.getItem(ThemeService.STORAGE_KEY);
      if (raw === 'light' || raw === 'dark' || raw === 'auto')
      {
        return raw;
      }
    }
    catch
    {
      // ignore
    }
    return 'auto';
  }

  private save(pref: ThemePref): void
  {
    try
    {
      localStorage.setItem(ThemeService.STORAGE_KEY, pref);
    }
    catch
    {
      // Storage unavailable — theme just won't persist.
    }
  }
}
