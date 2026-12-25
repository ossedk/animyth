// Runs before the rest of the game. Older browsers (Chrome 109 is the last one for Windows 7 and 8) lack a few
// built-in functions the game uses, and a single missing one stopped the battle after its first round.
// Each is added only where the browser has none, and never shows up when an object is looped over.
(() => {
  const add = (owner, name, value) => {
    if (typeof owner?.[name] !== 'function') Object.defineProperty(owner, name, { value, writable: true, configurable: true });
  };
  const list = Array.prototype;
  const at = function (index) { const i = Math.trunc(index) || 0; return this[i < 0 ? this.length + i : i]; };
  add(list, 'at', at);
  add(String.prototype, 'at', at);
  add(Object.getPrototypeOf(Int8Array.prototype), 'at', at);
  add(list, 'findLast', function (test, self) {
    for (let i = this.length - 1; i >= 0; i--) if (test.call(self, this[i], i, this)) return this[i];
  });
  add(list, 'findLastIndex', function (test, self) {
    for (let i = this.length - 1; i >= 0; i--) if (test.call(self, this[i], i, this)) return i;
    return -1;
  });
  add(list, 'toReversed', function () { return Array.from(this).reverse(); });
  add(list, 'toSorted', function (order) { return Array.from(this).sort(order); });
  add(String.prototype, 'replaceAll', function (find, put) {
    if (find instanceof RegExp) return this.replace(find, put);
    return typeof put === 'function' ? this.split(find).reduce((done, part) => done + put(find) + part) : this.split(find).join(put);
  });
  add(Object, 'hasOwn', (object, key) => Object.prototype.hasOwnProperty.call(object, key));
  // The game copies plain data only: match states, plans and collections.
  add(globalThis, 'structuredClone', value => {
    const seen = new Map();
    const copy = item => {
      if (typeof item === 'function') throw new TypeError('A function cannot be copied');
      if (!item || typeof item !== 'object') return item;
      if (seen.has(item)) return seen.get(item);
      if (item instanceof Date) return new Date(item);
      const twin = Array.isArray(item) ? new Array(item.length) : item instanceof Map ? new Map() : item instanceof Set ? new Set() : {};
      seen.set(item, twin);
      if (item instanceof Map) for (const [key, inner] of item) twin.set(copy(key), copy(inner));
      else if (item instanceof Set) for (const inner of item) twin.add(copy(inner));
      else for (const key of Object.keys(item)) twin[key] = copy(item[key]);
      return twin;
    };
    return copy(value);
  });
  if (globalThis.CanvasRenderingContext2D) add(CanvasRenderingContext2D.prototype, 'roundRect', function (x, y, w, h, radius = 0) {
    const r = Math.min(Number(Array.isArray(radius) ? radius[0] : radius) || 0, Math.abs(w) / 2, Math.abs(h) / 2);
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
  });
})();
