import { useSearchParams } from "react-router-dom";

import {
  DEFAULT_MODE,
  DISPLAY_MODES,
  MODE_PARAM,
  type DisplayMode,
} from "@features/pokemons/pages/list/constants/display-modes";

export const useDisplayMode = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const modeParam = searchParams.get(MODE_PARAM) as DisplayMode;

  const currentMode =
    DISPLAY_MODES.find((mode) => mode.value === modeParam)?.value ??
    DEFAULT_MODE;

  const setMode = (mode: DisplayMode) => {
    setSearchParams((prev) => {
      if (mode === DEFAULT_MODE) {
        prev.delete(MODE_PARAM);
      } else {
        prev.set(MODE_PARAM, mode);
      }

      if (mode === "infinite") {
        prev.delete("page");
      }

      return prev;
    });
  };

  return {
    mode: currentMode,
    setMode,
    isPagination: currentMode === "pagination",
    isInfinite: currentMode === "infinite",
  };
};
