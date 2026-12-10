import { useEffect, useState } from "react";

import { themes, type AccentTheme } from "../constants/themes";

const STORAGE_KEY = "accent-theme";
const THEME_CLASSES = ["theme-green", "theme-teal", "theme-orange", "theme-blue"];

const isAccentTheme = (value: string | null): value is AccentTheme => {
  return value !== null && Object.hasOwn(themes, value);
};

const getInitialAccentTheme = (): AccentTheme => {
  const savedTheme = localStorage.getItem(STORAGE_KEY);

  return isAccentTheme(savedTheme) ? savedTheme : "blue";
};

export const useAccentTheme = () => {
  const [accentTheme, setAccentTheme] = useState<AccentTheme>(getInitialAccentTheme);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove(...THEME_CLASSES);
    root.classList.add(`theme-${accentTheme}`);

    localStorage.setItem(STORAGE_KEY, accentTheme);
  }, [accentTheme]);

  return {
    accentTheme,
    setAccentTheme,
  };
};
