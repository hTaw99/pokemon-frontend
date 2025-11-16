import { useTransition } from "react";
import { Button } from "@design-system/button";
import { useDisplayMode } from "../hooks/use-display-mode";
import { DISPLAY_MODES } from "../constants/display-modes";

export const ModeSwitcher = () => {
  const [isPending, startTransition] = useTransition();
  const { mode, setMode } = useDisplayMode();

  const handleModeSwitch = (
    newMode: (typeof DISPLAY_MODES)[number]["value"]
  ) => {
    if (newMode === mode) return;

    startTransition(() => {
      setMode(newMode);
    });
  };

  return (
    <div className="flex justify-center items-center gap-2">
      {DISPLAY_MODES.map((displayMode) => (
        <Button
          key={displayMode.value}
          variant={mode === displayMode.value ? "primary" : "outline"}
          onClick={() => handleModeSwitch(displayMode.value)}
          disabled={mode !== displayMode.value && isPending}
        >
          {displayMode.label}
        </Button>
      ))}
    </div>
  );
};
