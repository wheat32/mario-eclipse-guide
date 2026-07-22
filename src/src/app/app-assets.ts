/**
 * Centralized paths to static images (served from src/public/ at /images).
 * If you rename a file in public/images/, update it here in one place.
 */
export const IMAGES =
{
  banner: 'images/super-mario-sunshine-banner.png',
  shine: 'images/shine-sprite.png',
  blueCoin: 'images/SMSbluecoin.png',
} as const;

/** Build a full path for a guide screenshot referenced as e.g. "guides/foo.png". */
export function guideImage(path: string): string
{
  return `images/${path}`;
}
