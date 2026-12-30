/** Loads Three.js on first use, so pages show their text before the 3D arrives. */
async function create() {
  const [{ Engine }, models] = await Promise.all([import('./engine'), import('./models')]);
  return { engine: new Engine(), ...models };
}

let pending: ReturnType<typeof create> | undefined;

/** Rejects when the browser has no WebGL. */
export function load3d(): ReturnType<typeof create> {
  return (pending ??= create());
}

let queue: Promise<unknown> = Promise.resolve();

/** Runs heavy jobs one at a time, letting the page scroll and respond between them. */
export function inTurn(job: () => void): Promise<void> {
  const run = queue.then(() => new Promise((next) => setTimeout(next))).then(job);
  queue = run.catch(() => undefined);
  return run;
}

export const prefersStill = (): boolean =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
