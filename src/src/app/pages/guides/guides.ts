import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GUIDES } from '../../data/guides';
import { STAGES } from '../../data/stages';
import { Guide } from '../../models';

/** A guide paired with its stage's display name, ready for the template. */
interface GuideCard
{
  guide: Guide;
  stageName: string;
}

@Component({
  selector: 'app-guides',
  imports: [RouterLink],
  templateUrl: './guides.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Guides
{
  private readonly stageNames = new Map(STAGES.map((s) => [s.id, s.name] as const));

  protected readonly cards: GuideCard[] = GUIDES.map((guide) =>
  {
    return { guide, stageName: this.stageNames.get(guide.stageId) ?? 'Unknown stage' };
  });

  protected difficultyClass(difficulty: string | undefined): string
  {
    switch (difficulty)
    {
      case 'Easy':
        return 'text-bg-success';
      case 'Tricky':
        return 'text-bg-warning';
      case 'Expert':
        return 'text-bg-danger';
      default:
        return 'text-bg-secondary';
    }
  }
}
