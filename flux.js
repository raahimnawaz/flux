/* flux — shared no-dependency utilities.
   Loaded before each page's inline script; these globals replace the copies
   the pages used to each define. Keep them tiny and side-effect-free. */

// create an SVG element with attributes
function mk(tag, attrs){
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
  return e;
}

// set an element's text by id (no-op if missing)
function txt(id, s){
  const el = document.getElementById(id);
  if (el) el.textContent = s;
}

// read a CSS custom property off :root, trimmed
function getCSS(v){
  return getComputedStyle(document.documentElement).getPropertyValue(v).trim();
}

// clamp a number to [lo, hi]
function clamp(v, lo, hi){ return Math.max(lo, Math.min(hi, v)); }

// standard-normal sample (Box–Muller)
function randn(){
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
