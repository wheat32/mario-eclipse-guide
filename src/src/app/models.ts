export type CollectibleType = 'shine' | 'blue-coin';

/** A single collectible: one Shine Sprite or one Blue Coin. */
export interface Collectible
{
  /** Stable, unique id. Used as the localStorage key for its checked state.
   *  Never reuse or renumber these once shipped, or players lose their progress. */
  id: string;
  type: CollectibleType;
  /** Display name, e.g. "Episode 1: The Shining Sands" or "Blue Coin #3". */
  name: string;
  /** Optional short hint shown under the name on the checklist. */
  hint?: string;
  /** If set, links to a Guide (see guides.ts) shown with a "Guide" button. */
  guideId?: string;
}

/** A stage / world grouping its collectibles. */
export interface Stage
{
  /** Stable, unique id. Also used as the anchor target for the side nav. */
  id: string;
  name: string;
  /** Optional Bootstrap icon name (without the `bi-` prefix) for the nav. */
  icon?: string;
  /** Grouping label for the side nav, e.g. "Classic" or "Eclipse — New Areas". */
  group?: string;
  collectibles: Collectible[];
}

/** One block of guide content. Render top-to-bottom. */
export interface GuideSection
{
  heading?: string;
  /** Paragraphs of body text. */
  body?: string[];
  /** Path under /images (e.g. "guides/foo.png") for a screenshot. */
  image?: string;
  imageCaption?: string;
  /** Highlighted tip callouts. */
  tips?: string[];
}

/** A full guide page for a specific collectible. */
export interface Guide
{
  /** Matches Collectible.guideId. */
  id: string;
  title: string;
  /** One-line summary shown on the guides index and card. */
  summary: string;
  /** The stage this guide belongs to (for breadcrumbs / grouping). */
  stageId: string;
  /** Difficulty label, free-form (e.g. "Easy", "Tricky", "Expert"). */
  difficulty?: string;
  sections: GuideSection[];
}
