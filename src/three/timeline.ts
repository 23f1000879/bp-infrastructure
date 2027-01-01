/** Scroll ranges of the build story, shared by the 3D scene and the text over it. */
export const stageStarts = [0, 0.13, 0.3, 0.48, 0.64, 0.81] as const;

/** Where each stage is finished: the stage buttons scroll here. */
export const stageRests = [0, 0.285, 0.465, 0.61, 0.785, 1] as const;

export const stageAt = (p: number) => {
  let stage = 0;
  stageStarts.forEach((start, i) => {
    if (p >= start) stage = i;
  });
  return stage;
};

export const sectionProgress = (section: HTMLElement) => {
  const box = section.getBoundingClientRect();
  return Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
};

type Key = readonly [at: number, value: number];

/** Value at p, easing from key to key and resting on equal neighbours. */
export const keys = (p: number, list: readonly Key[]) => {
  if (p <= list[0][0]) return list[0][1];
  for (let i = 1; i < list.length; i++) {
    const [b, y] = list[i];
    if (p <= b) {
      const [a, x] = list[i - 1];
      const t = b === a ? 1 : (p - a) / (b - a);
      return x + (y - x) * t * t * (3 - 2 * t);
    }
  }
  return list[list.length - 1][1];
};

// The page opens on the finished site, clears it, then builds it again.
export const build = {
  water: [[0.04, 1], [0.09, 0], [0.65, 0], [0.77, 1]],
  rim: [[0.05, 1], [0.1, 0], [0.49, 0], [0.59, 1]],
  stone: [[0.06, 1], [0.12, 0], [0.31, 0], [0.45, 1]],
  dig: [[0.08, 1], [0.135, 0], [0.15, 0], [0.275, 1]],
  road: [[0.04, 1], [0.1, 0], [0.82, 0], [0.95, 1]],
} satisfies Record<string, readonly Key[]>;

export const view = {
  yaw: [[0, -0.5], [0.13, -0.3], [0.285, -0.36], [0.465, -0.2], [0.61, -0.62], [0.785, -0.42], [1, -0.82]],
  pitch: [[0, 0.5], [0.13, 0.46], [0.285, 0.56], [0.465, 0.6], [0.61, 0.52], [0.785, 0.44], [1, 0.5]],
  zoom: [[0, 1], [0.13, 0.98], [0.285, 0.98], [0.465, 1.04], [0.61, 0.98], [0.785, 1], [1, 0.98]],
} satisfies Record<string, readonly Key[]>;
