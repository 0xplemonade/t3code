import type { ComponentType } from "react";
import type { HighlightedLines } from "../lib/highlights";

export const NativeCommandText: ComponentType<{
  readonly lines: HighlightedLines;
  readonly muted?: boolean;
}> | null = null;
