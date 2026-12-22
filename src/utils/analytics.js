/** Send a Plausible custom event. Never let analytics break the game. */
export function track(event, props) {
  try {
    window.plausible?.(event, props ? { props } : undefined);
  } catch {
    // Ignore.
  }
}
