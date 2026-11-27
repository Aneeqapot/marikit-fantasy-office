import { Texture } from 'pixi.js';

// A purpose-built, high-resolution floor sprite. The portrait SVG is detailed
// but was being crushed into the game's 18x32 character cell. These 48x64
// frames keep Marikit readable and provide real alternating walk poses.
export const MARIKIT_FRAME_WIDTH = 48;
export const MARIKIT_FRAME_HEIGHT = 64;

type View = 'front' | 'back' | 'side';
type Pose = 'stand' | 'stepA' | 'stepB' | 'workA' | 'workB' | 'readA' | 'readB';

const OUTLINE = '#513746';
const RED = '#a92737';
const GOLD = '#e7b94f';

function svgFrame(view: View, pose: Pose): string {
  const back = view === 'back';
  const side = view === 'side';
  const step = pose === 'stepA' ? -1 : pose === 'stepB' ? 1 : 0;
  const working = pose === 'workA' || pose === 'workB';
  const reading = pose === 'readA' || pose === 'readB';
  const bob = step ? (pose === 'stepA' ? -1 : 1) : 0;
  const face = back ? '' : `
    <ellipse cx="20" cy="26" rx="1.7" ry="2.5" fill="#513746"/><ellipse cx="29" cy="26" rx="1.7" ry="2.5" fill="#513746"/>
    <circle cx="20.5" cy="25.4" r=".65" fill="#fff"/><circle cx="29.5" cy="25.4" r=".65" fill="#fff"/>
    <path d="M22 33q2.5 2 5 0" fill="none" stroke="#a94350" stroke-width="1.4" stroke-linecap="round"/>
    <ellipse cx="16.5" cy="31" rx="2.2" ry="1.1" fill="#e99b91" opacity=".7"/><ellipse cx="32.5" cy="31" rx="2.2" ry="1.1" fill="#e99b91" opacity=".7"/>`;
  const head = side
    ? '<path d="M15 13q0-9 9-10 10 1 11 10v12q-1 10-10 11-9-1-10-11z" fill="#f7dfca" stroke="#513746" stroke-width="1.6"/><path d="M14 15q-2-12 8-14 10-2 14 7l-4 3-3-5q-5 5-13 6z" fill="#d64b48" stroke="#513746" stroke-width="1.6"/><path d="M33 11q6 5 4 14l-3 5 3 4-5 4 3 5-6 4 4 6q-4 5-8 0l-1-6 4-4-4-4 5-4-4-4 4-6q1-7-2-10z" fill="#b52d3a" stroke="#513746" stroke-width="1.5"/>'
    : `<path d="M10 15q0-12 14-13 14 1 14 13v9q-1 12-14 13-13-1-14-13z" fill="#f7dfca" stroke="#513746" stroke-width="1.7"/><path d="M9 17Q6 3 18 1q14-3 20 8 3 5 1 12l-5-3-2-8q-5 5-11 5-6 0-9-3z" fill="#d64b48" stroke="#513746" stroke-width="1.7"/><path d="M10 18q-2 8 2 13l3-1 1-11m17-1q3 8-1 13l-3-1-1-11" fill="#c53e43" stroke="#513746" stroke-width="1.3"/>${face}`;
  const legs = step
    ? `<path d="M17 49h7v7q-4 2-8 0zm9 0h7v7q-4 2-8 0z" fill="#f2dfc8" stroke="#513746" stroke-width="1.2"/><path d="M15 55q4 1 9-1l2 3v3H14q-2-2 1-5zm11-1q4 2 8 1l2 4q1 2-2 2H24l1-4z" fill="#76283a" stroke="#513746" stroke-width="1.2"/>`
    : '<path d="M17 48h7v8q-3 2-7 0zm9 0h7v8q-4 2-7 0z" fill="#f2dfc8" stroke="#513746" stroke-width="1.2"/><path d="M15 55h11l1 5H14q-2-3 1-5zm11 0h10l2 4q0 2-3 2H25z" fill="#76283a" stroke="#513746" stroke-width="1.2"/>';
  const spellbook = back ? '' : `<path d="M${working ? 17 : 18} 39q5-2 9 1v10q-5-2-9 0z" fill="#fff2c9" stroke="#513746" stroke-width="1.2"/><path d="M27 40q4-3 9-1v11q-5-2-9 0z" fill="#edc76e" stroke="#513746" stroke-width="1.2"/><path d="M27 41v9m2-6 2 1 2-1" fill="none" stroke="#a92737" stroke-width=".8"/>`;
  const armPose = working ? 'M15 39l5 2 1 6-4 2-4-5zm18 0-5 2-1 6 4 2 4-5z'
    : reading ? 'M15 37l5 2 2 7-4 2-5-6zm18 0-5 2-2 7 4 2 5-6z'
    : 'M15 36l4 2-2 8-4 1-2-3zm18 0-4 2 2 8 4 1 2-3z';
  const braid = side ? '' : '<path d="M35 14q7 6 5 13l-3 5 4 4-5 4 4 4-6 4 3 5q-4 4-7 0l-1-5 4-4-3-4 4-4-3-4 3-5q1-6-2-9z" fill="#b52d3a" stroke="#513746" stroke-width="1.5"/><path d="M38 20q3 5 0 9m-1 5 3 4-4 3 4 4-4 3m-1 4 2 3" fill="none" stroke="#ff9a79" stroke-width="1"/>';
  const tiara = back ? '' : '<path d="M12 14q12-7 25 0" fill="none" stroke="#e7b94f" stroke-width="2"/><path d="m24 7 1.3 2 2.4.4-1.7 1.6.4 2.4-2.4-1.2-2.2 1.2.4-2.4-1.8-1.6 2.4-.4z" fill="#ffe69a" stroke="#8a5a35" stroke-width=".6"/>';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="64" viewBox="0 0 48 64">
    <ellipse cx="24" cy="61" rx="12" ry="2" fill="#513746" opacity=".16"/>
    <g transform="translate(0 ${bob})">
      ${head}${braid}${tiara}
      <path d="M17 36q-6 3-8 11l-2 5q8 4 17 2 10 2 18-2l-2-5q-2-8-8-11l-4-2h-7z" fill="${RED}" stroke="#513746" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M19 35q2 5 5 7 4-2 6-7l3 2-3 12-6 5-6-5-3-12z" fill="#f1c96b" stroke="#513746" stroke-width="1.2"/>
      <path d="M15 37${armPose.slice(4)}" fill="#f8edda" stroke="#513746" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M33 37${armPose.slice(armPose.indexOf('M18') >= 0 ? 20 : 26)}" fill="#f8edda" stroke="#513746" stroke-width="1.4" stroke-linejoin="round"/>
      ${legs}
      <path d="M13 53q11 4 22 0l1 3q-12 4-24 0z" fill="#8f2435" stroke="#513746" stroke-width="1"/><path d="M15 54q9 3 18 0" fill="none" stroke="${GOLD}" stroke-width="1"/>
      ${spellbook}
    </g>
  </svg>`;
}

function svgUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

async function textureFor(svg: string): Promise<Texture> {
  const image = new Image();
  image.src = svgUrl(svg);
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error('Could not rasterize Marikit floor frame'));
  });
  const canvas = document.createElement('canvas');
  canvas.width = MARIKIT_FRAME_WIDTH;
  canvas.height = MARIKIT_FRAME_HEIGHT;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not create Marikit sprite canvas');
  context.imageSmoothingEnabled = false;
  context.drawImage(image, 0, 0);
  const texture = Texture.from(canvas);
  texture.source.scaleMode = 'nearest';
  return texture;
}

const POSES: Pose[] = ['stand', 'stepA', 'stepB', 'workA', 'workB', 'readA', 'readB'];
let framesPromise: Promise<Texture[][]> | undefined;

/** Pixi's 3×7 character frame grid: front, back, and side rows. */
export function getMarikitFloorFrames(): Promise<Texture[][]> {
  if (!framesPromise) {
    framesPromise = Promise.all((['front', 'back', 'side'] as const).map(async (view) =>
      Promise.all(POSES.map((pose) => textureFor(svgFrame(view, pose))))
    )).catch((error) => {
      framesPromise = undefined;
      throw error;
    });
  }
  return framesPromise;
}
