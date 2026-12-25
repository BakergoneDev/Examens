"use client";

import { useEffect } from "react";
import Icon from "./Icon";

export default function ThemeToggle() {
  useEffect(() => {
    try {
      document.documentElement.dataset.theme = localStorage.getItem("bakepass-theme") || "dark";
    } catch {}
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("bakepass-theme", next);
    } catch {}
  }

  return (
    <button className="theme" type="button" onClick={toggle} aria-label="Switch theme">
      <Icon name="sun" />
      <Icon name="moon" />
    </button>
  );
}
