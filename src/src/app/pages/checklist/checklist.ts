import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProgressService } from '../../services/progress.service';
import { STAGES } from '../../data/stages';
import { Collectible, Stage } from '../../models';
import { IMAGES } from '../../app-assets';

type Filter = 'all' | 'collected' | 'uncollected';

/** A stage paired with the collectibles that pass the current filter. */
interface VisibleStage
{
  stage: Stage;
  visible: Collectible[];
}

@Component({
  selector: 'app-checklist',
  imports: [RouterLink],
  templateUrl: './checklist.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Checklist implements AfterViewInit
{
  protected readonly progress = inject(ProgressService);
  protected readonly images = IMAGES;
  protected readonly stages = STAGES;

  /** Stages grouped by their `group` label, preserving order, for the side nav. */
  protected readonly navGroups: Array<{ name: string; stages: Stage[] }> = (() =>
  {
    const groups: Array<{ name: string; stages: Stage[] }> = [];
    for (const stage of STAGES)
    {
      const name = stage.group ?? 'Other';
      let group = groups.find((g) => g.name === name);
      if (!group)
      {
        group = { name, stages: [] };
        groups.push(group);
      }
      group.stages.push(stage);
    }
    return groups;
  })();

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  /** Current visibility filter. */
  protected readonly filter = signal<Filter>('all');

  /** The stage currently scrolled into view (for the side-nav highlight). */
  protected readonly activeStageId = signal<string>(STAGES[0]?.id ?? '');

  /** Stages with their collectibles filtered by the active filter. */
  protected readonly visibleStages = computed<VisibleStage[]>(() =>
  {
    const filter = this.filter();
    return this.stages.map((stage) =>
    {
      const visible = stage.collectibles.filter((c) =>
      {
        if (filter === 'collected')
        {
          return this.progress.isCollected(c.id);
        }
        if (filter === 'uncollected')
        {
          return !this.progress.isCollected(c.id);
        }
        return true;
      });
      return { stage, visible };
    });
  });

  protected setFilter(filter: Filter): void
  {
    this.filter.set(filter);
  }

  protected scrollToStage(id: string): void
  {
    const el = this.host.nativeElement.querySelector(`#stage-${id}`) as HTMLElement | null;
    if (el)
    {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  protected confirmReset(): void
  {
    if (confirm('Reset all progress? This clears every checkmark and cannot be undone.'))
    {
      this.progress.resetAll();
    }
  }

  /**
   * Per-stage tallies for the two counters: Shine Sprites and Blue Coins.
   * Reads the collected signal (via isCollected) so it stays reactive.
   */
  protected counts(stage: Stage): {
    shineDone: number;
    shineTotal: number;
    blueCoinDone: number;
    blueCoinTotal: number;
  }
  {
    let shineDone = 0;
    let shineTotal = 0;
    let blueCoinDone = 0;
    let blueCoinTotal = 0;
    for (const c of stage.collectibles)
    {
      const done = this.progress.isCollected(c.id);
      if (c.type === 'shine')
      {
        shineTotal++;
        if (done)
        {
          shineDone++;
        }
      }
      else
      {
        blueCoinTotal++;
        if (done)
        {
          blueCoinDone++;
        }
      }
    }
    return { shineDone, shineTotal, blueCoinDone, blueCoinTotal };
  }

  /** Download the current progress as a JSON backup file. */
  protected exportProgress(): void
  {
    const blob = new Blob([this.progress.exportBackup()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mario-eclipse-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  /** Load progress from a backup file chosen in the file picker. */
  protected importProgress(event: Event): void
  {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file)
    {
      return;
    }
    const reader = new FileReader();
    reader.onload = () =>
    {
      const count = this.progress.restore(String(reader.result));
      if (count < 0)
      {
        alert('That file was not a valid progress backup.');
      }
      else
      {
        alert(`Restored ${count} collected item${count === 1 ? '' : 's'}.`);
      }
      input.value = '';
    };
    reader.readAsText(file);
  }

  // ── Scrollspy: highlight the stage currently in view ───────────────────────

  ngAfterViewInit(): void
  {
    const sections = Array.from(
      this.host.nativeElement.querySelectorAll('.stage-section'),
    ) as HTMLElement[];

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined')
    {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) =>
      {
        for (const entry of entries)
        {
          if (entry.isIntersecting)
          {
            const id = entry.target.id.replace('stage-', '');
            this.activeStageId.set(id);
          }
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 },
    );

    for (const section of sections)
    {
      observer.observe(section);
    }

    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
