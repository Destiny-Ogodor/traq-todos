import { useEffect } from "react";

export default function useOutsideClick(ref, callback, ignoreRefs = []) {
  useEffect(() => {
    if (typeof callback !== "function") return; // safe guard

    const isIgnored = (target) =>
      ignoreRefs.some((r) => r?.current && r.current.contains(target));

    const handle = (event) => {
      const el = ref?.current;
      if (!el) return;

      if (el.contains(event.target)) return; // inside
      if (isIgnored(event.target)) return; // on a trigger we ignore

      callback(event);
    };

    document.addEventListener("pointerdown", handle);
    return () => document.removeEventListener("pointerdown", handle);
  }, [ref, callback, ignoreRefs]);
}
