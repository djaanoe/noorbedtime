type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

/** Records a Google Analytics event. Does nothing when analytics is blocked or not loaded. */
export function trackEvent(name: string, params?: Record<string, string>) {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
}
