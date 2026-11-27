const WIDTH = 320;
const HEIGHT = 480;

export interface MarikitPosterOptions {
  name?: string;
  accent?: string;
}

/**
 * A lightweight data URL generator for Marikit's standing fantasy poster.
 * It complements the existing SVG and gives floor/UI code a single hook for
 * future export and animation work. The app still uses the SVG below until
 * the floor renderer is replaced with a larger custom sprite pipeline.
 */
export function marikitPosterPlaceholder(options: MarikitPosterOptions = {}): string {
  const name = options.name ?? 'MARIKIT';
  const accent = options.accent ?? '#d8a84e';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}"><rect width="320" height="480" rx="18" fill="#4a302e"/><circle cx="160" cy="150" r="96" fill="#f4ecd6"/><text x="160" y="450" text-anchor="middle" font-size="24" fill="${accent}" font-family="Georgia,serif">${name}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
