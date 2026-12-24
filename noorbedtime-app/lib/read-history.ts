const KEY = "noorbedtime-read";

/** Stories finished on this device. Kept in the browser only, never sent anywhere. */
export function getReadSlugs(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function markAsRead(slug: string) {
  try {
    const slugs = getReadSlugs();
    if (!slugs.includes(slug)) localStorage.setItem(KEY, JSON.stringify([...slugs, slug]));
  } catch {
    // Storage can be full or blocked. The picker still works without it.
  }
}
