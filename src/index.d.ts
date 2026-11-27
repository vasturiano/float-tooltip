import type { ReactElement } from 'react';

type TooltipContent = HTMLElement | ReactElement | string | boolean | null;

type ConfigOptions = {
  style: {};
}

declare class Tooltip {
  constructor(element: HTMLElement, configOptions?: ConfigOptions);

  content(): TooltipContent;
  content(content: TooltipContent): Tooltip;
  offsetX(): number | string | null;
  offsetX(offset: number | string | null): Tooltip;
  offsetY(): number | string | null;
  offsetY(offset: number | string | null): Tooltip;

  positionFromEvent(event: MouseEvent): Tooltip;
}

export default Tooltip;
