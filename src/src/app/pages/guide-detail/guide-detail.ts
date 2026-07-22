import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GUIDES } from '../../data/guides';
import { STAGES } from '../../data/stages';
import { guideImage } from '../../app-assets';

@Component({
  selector: 'app-guide-detail',
  imports: [RouterLink],
  templateUrl: './guide-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuideDetail
{
  /** Bound from the route param `:id` via router component-input binding. */
  readonly id = input.required<string>();

  protected readonly guide = computed(() =>
  {
    return GUIDES.find((g) => g.id === this.id());
  });

  protected readonly stageName = computed(() =>
  {
    const guide = this.guide();
    if (!guide)
    {
      return '';
    }
    return STAGES.find((s) => s.id === guide.stageId)?.name ?? '';
  });

  protected imagePath(path: string): string
  {
    return guideImage(path);
  }
}
