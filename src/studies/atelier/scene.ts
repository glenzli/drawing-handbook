// A light or camera change must never put yesterday's marks under a new guide.
const key = (id: string) => 'drawing-handbook:scene:1:' + id;
export function pageId(id: string, scene?: number[]) {
  return scene ? id + '/' + scene.join(',') : id;
}

export function rememberScene(id: string, scene: number[]) {
  try {
    localStorage.setItem(key(id), JSON.stringify(scene));
  } catch {
    /* The paper warns if a draft is unsaved. */
  }
}

export function readScene(id: string, ranges: readonly (readonly [number, number])[]): number[] | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(key(id)) || 'null');
    if (
      Array.isArray(saved) &&
      saved.length === ranges.length &&
      saved.every((x, i) => Number.isFinite(x) && x >= ranges[i][0] && x <= ranges[i][1])
    )
      return saved;
  } catch {
    /* Use the lesson's starting position. */
  }
}
