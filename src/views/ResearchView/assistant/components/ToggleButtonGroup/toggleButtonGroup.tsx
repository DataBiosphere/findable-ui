import { ToggleButton } from "@mui/material";
import Link from "next/link";
import { JSX } from "react";
import { Beta } from "../../../../../components/common/Chip/components/Beta/beta";
import type { BaseComponentProps } from "../../../../../components/types";
import { useAiRoutes } from "../../../../../hooks/ai/useAiRoutes/hook";
import { StyledToggleButtonGroup } from "./toggleButtonGroup.styles";

/**
 * Search/Research toggle for the research view, linking back to the explore view. It has no padding of its own; the
 * caller places it, for example wrapped in `StyledBox` from its styles file, as `Assistant` does.
 * @param props - Component props.
 * @param props.className - Class name applied to the toggle button group.
 * @returns The toggle, or null if AI routes are not configured.
 */
export const ToggleButtonGroup = ({
  className,
}: BaseComponentProps): JSX.Element | null => {
  const { routes } = useAiRoutes() || {};

  if (!routes) return null;

  return (
    <StyledToggleButtonGroup className={className} exclusive>
      {/* These are links between views, so the current one is marked with
        aria-current; aria-pressed, which ToggleButton sets, is not allowed on
        a link. */}
      <ToggleButton
        aria-pressed={undefined}
        component={Link}
        href={routes.search}
        value="search"
      >
        Search
      </ToggleButton>
      <ToggleButton
        aria-current="page"
        aria-pressed={undefined}
        component={Link}
        href={routes.research}
        selected
        value="research"
      >
        Research <Beta />
      </ToggleButton>
    </StyledToggleButtonGroup>
  );
};
