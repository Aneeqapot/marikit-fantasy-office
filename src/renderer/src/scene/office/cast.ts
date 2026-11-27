// The Office cast — roster metadata + sprite frames.
//
// Both the static portraits (cards / picker) and the in-scene walking sprites are
// fully custom-drawn from the same per-character recipes in portraitArt.ts:
// the scene sprite reuses the portrait's exact head/face/clothing and adds legs,
// so an agent on the office floor looks identical to its card. The LimeZu base
// sheets are no longer used for the cast. See assets/ATTRIBUTION.md.
//
// A `custom:<id>` or `preset:<n>` character goes through the same path: the
// painter resolves the name to a recipe, so the floor never has to know which
// kind of character it is drawing.

import { Texture } from 'pixi.js';
import { recipeKey } from '@shared/avatars';
import { paintPortrait, resolveRecipe, sceneFrameBufs, costumeOf, SCENE_W, SCENE_H } from './portraitArt';
import marikitPriestUrl from '@/assets/characters/marikit-priest.svg?url';

import {
  OFFICE_CAST,
  CAST_BY_NAME,
  DEFAULT_CHARACTER,
  castMemberFor,
  hexToNumber,
  type OfficeCharacterName,
  type CastMember
} from './castRoster';

// Re-exported so scene code keeps a single import site for roster + frames.
export { OFFICE_CAST, CAST_BY_NAME, DEFAULT_CHARACTER, castMemberFor, hexToNumber };
export type { OfficeCharacterName, CastMember };

// ─── scene frames ────────────────────────────────────────────────────────────
// Keyed by name AND recipe content: editing a custom avatar changes its key,
// so the next getCastFrames for that name builds fresh textures instead of
// serving the ones drawn before the edit.
const frameCache = new Map<string, Texture[][]>();

function bufToTexture(buf: Uint8ClampedArray): Texture {
  const canvas = document.createElement('canvas');
  canvas.width = SCENE_W; canvas.height = SCENE_H;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(SCENE_W, SCENE_H);
  img.data.set(buf);
  ctx.putImageData(img, 0, 0);
  const tex = Texture.from(canvas);
  tex.source.scaleMode = 'nearest';
  return tex;
}

/**
 * Load the original Marikit artwork into the floor's 18×32 frame size. The
 * original vector stays crisp at large portrait sizes; nearest-neighbour
 * scaling makes its red hair, ivory face, red robe and gold details identifiable
 * at floor scale. The floor animation reuses this portrait across its poses.
 */
let marikitFramePromise: Promise<Texture[][]> | undefined;
function marikitFloorFrames(): Promise<Texture[][]> {
  if (!marikitFramePromise) {
    marikitFramePromise = new Promise<Texture[][]>((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = SCENE_W;
          canvas.height = SCENE_H;
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('Could not create Marikit sprite canvas');
          ctx.imageSmoothingEnabled = false;
          ctx.clearRect(0, 0, SCENE_W, SCENE_H);
          ctx.drawImage(image, 0, 0, SCENE_W, SCENE_H);
          const texture = Texture.from(canvas);
          texture.source.scaleMode = 'nearest';
          // CharacterSprite expects rows [front, back, side] and seven columns.
          // Reuse the same tiny full-body illustration in each pose until we
          // create a dedicated animated fantasy sprite sheet.
          const pose = Array.from({ length: 7 }, () => texture);
          resolve([pose, [...pose], [...pose]]);
        } catch (error) {
          reject(error);
        }
      };
      image.onerror = () => reject(new Error('Could not load Marikit floor artwork'));
      image.src = marikitPriestUrl;
    }).catch((error) => {
      // Permit a later floor rebuild to retry after an asset/chunk load failure.
      marikitFramePromise = undefined;
      throw error;
    });
  }
  return marikitFramePromise;
}

/**
 * Frame grid CharacterSprite expects: 3 rows (down, up, right) × 7 frames
 * [walk1, walk2, walk3, type1, type2, read1, read2]. Built-in cast uses its
 * procedural recipes; Marikit uses the original fantasy priest illustration.
 */
export async function getCastFrames(name: OfficeCharacterName): Promise<Texture[][]> {
  if (name === 'michael') return marikitFloorFrames();
  // The costume is part of the key: turning the season off or on hands out
  // fresh textures instead of the ones drawn for the other look.
  const recipe = resolveRecipe(name);
  const key = `${name}|${recipeKey(recipe)}|${costumeOf(recipe) ?? ''}`;
  const cached = frameCache.get(key);
  if (cached) return cached;
  const { front, back } = sceneFrameBufs(name);
  const toRow = (bufs: Uint8ClampedArray[]): Texture[] => {
    const [stand, stepL, stepR] = bufs.map(bufToTexture);
    return [stand, stepL, stepR, stand, stand, stand, stand];
  };
  const frontRow = toRow(front);
  const frames: Texture[][] = [frontRow, toRow(back), frontRow]; // down, up, right
  frameCache.set(key, frames);
  return frames;
}

/**
 * Paint a character's static portrait for cards / the picker (delegates to the
 * custom procedural composer in portraitArt.ts).
 */
export async function paintCastPortrait(
  ctx: CanvasRenderingContext2D,
  name: OfficeCharacterName,
  scale = 2,
): Promise<void> {
  paintPortrait(ctx, name, scale);
}
