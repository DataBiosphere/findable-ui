import { ArrowDropDownRounded } from "@mui/icons-material";
import type { JSX, MouseEvent, Ref } from "react";
import { DataDictionaryAnnotation } from "../../../../common/entities";
import { getPopupAriaProps, HAS_POPUP } from "../../../../utils/ariaPopup";
import { Tooltip } from "../../../DataDictionary/components/Tooltip/tooltip";
import { SURFACE_TYPE } from "../surfaces/types";
import { StyledButton } from "./filterLabel.styles";

/**
 * Props for the FilterLabel component.
 */
export interface FilterLabelProps {
  annotation?: DataDictionaryAnnotation;
  count?: number;
  disabled?: boolean;
  isOpen: boolean;
  label: string;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  /**
   * Id of the filter panel this label opens, owned by `Filter`. Optional so
   * the component stays usable standalone; without it the label announces
   * expanded state but names no controlled surface.
   */
  panelId?: string;
  /** Ref to the label's button, e.g. to return focus to it once the category's last tag is removed. */
  ref?: Ref<HTMLButtonElement>;
  surfaceType: SURFACE_TYPE;
}

/**
 * Filter label button that opens the filter panel, announced as a dialog popup, showing the label with the count in parentheses when the count is non-zero.
 * The annotation is shown in a data dictionary tooltip, except in the filter drawer, where the tooltip would open beside the drawer over the page, and while the panel is open.
 * @param props - Component props.
 * @param props.annotation - Data dictionary annotation, shown in the tooltip.
 * @param props.count - Number of category values.
 * @param props.disabled - Whether the button is disabled; defaults to false.
 * @param props.isOpen - Whether the filter panel is open.
 * @param props.label - Filter label.
 * @param props.onClick - Function invoked when the button is clicked.
 * @param props.panelId - Id of the filter panel this label opens; without it, no aria-controls is set.
 * @param props.ref - Ref to the label's button.
 * @param props.surfaceType - Filter surface type.
 * @returns The filter label.
 */
export const FilterLabel = ({
  annotation,
  count,
  disabled = false,
  isOpen,
  label,
  onClick,
  panelId,
  ref,
  surfaceType,
}: FilterLabelProps): JSX.Element => {
  const filterLabel = count ? `${label}\xa0(${count})` : label; // When the count is present, a non-breaking space is used to prevent it from being on its own line
  return (
    <Tooltip
      // No tooltip in the drawer, where it would open over the page and shift
      // it, or while the panel is open, where it would sit beside the panel.
      description={
        isOpen || surfaceType === SURFACE_TYPE.DRAWER
          ? undefined
          : annotation?.description
      }
      enterDelay={300}
      placement="right"
      title={annotation?.label}
    >
      <StyledButton
        {...getPopupAriaProps({
          // The panel is a Popper in a portal — a floating dialog, not a
          // region expanding in place — so it is a popup.
          disabled,
          hasPopup: HAS_POPUP.DIALOG,
          id: panelId,
          open: isOpen,
        })}
        color="inherit"
        disabled={disabled}
        endIcon={<ArrowDropDownRounded fontSize="small" />}
        fullWidth
        isOpen={isOpen}
        onClick={onClick}
        ref={ref}
        surfaceType={surfaceType}
      >
        {filterLabel}
      </StyledButton>
    </Tooltip>
  );
};
