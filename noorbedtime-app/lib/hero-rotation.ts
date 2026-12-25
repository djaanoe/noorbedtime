/**
 * Picks which hero story shows, never the same one twice in a row on a device.
 *
 * Every hero story is in the page's HTML and CSS shows the one named by
 * <html data-hero>. This runs inline before the hero is painted (see app/page.tsx),
 * so it is turned into a string: it must not use anything from outside itself.
 */
export function rollHero(images: string[]) {
  const key = "noorbedtime-hero";
  let last = -1;
  try {
    last = parseInt(localStorage.getItem(key) || "-1", 10);
  } catch {}
  if (!(last >= 0 && last < images.length)) last = -1;
  let next = Math.floor(Math.random() * (last < 0 ? images.length : images.length - 1));
  if (last >= 0 && next >= last) next++;
  try {
    localStorage.setItem(key, String(next));
  } catch {}
  document.documentElement.setAttribute("data-hero", String(next));
  const preload = document.createElement("link");
  preload.rel = "preload";
  preload.as = "image";
  preload.href = images[next];
  preload.setAttribute("fetchpriority", "high");
  document.head.appendChild(preload);
}
