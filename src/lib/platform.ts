export function isTauri(): boolean {
  return (
    typeof window !== "undefined" && "isTauri" in window && !!window.isTauri
  );
}

function isAndroid(): boolean {
  return (
    typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent)
  );
}

export function isTauriAndroid(): boolean {
  return isTauri() && isAndroid();
}
