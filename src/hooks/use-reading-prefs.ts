import { useCallback, useSyncExternalStore } from "react";

const EVENT = "chronicle-prefs-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function set(key: string, value: string, className: string, on: boolean) {
  localStorage.setItem(key, value);
  document.documentElement.classList.toggle(className, on);
  window.dispatchEvent(new Event(EVENT));
}

/** Dark mode and the classic (black-and-white broadsheet) edition, remembered per browser. */
export function useReadingPrefs() {
  const dark = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("chronicle-theme") === "dark",
    () => false,
  );
  const classic = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("chronicle-mode") === "classic",
    () => false,
  );

  const toggleDark = useCallback(
    () => set("chronicle-theme", dark ? "light" : "dark", "dark", !dark),
    [dark],
  );
  const toggleClassic = useCallback(
    () => set("chronicle-mode", classic ? "web" : "classic", "classic", !classic),
    [classic],
  );

  return { dark, classic, toggleDark, toggleClassic };
}
