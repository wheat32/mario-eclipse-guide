import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProgressService } from '../../services/progress.service';
import { IMAGES } from '../../app-assets';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home
{
  protected readonly progress = inject(ProgressService);
  protected readonly images = IMAGES;

  /** Set false if the banner image fails to load, to hide the broken img. */
  protected readonly bannerAvailable = signal(true);

  protected onBannerError(): void
  {
    this.bannerAvailable.set(false);
  }
}
