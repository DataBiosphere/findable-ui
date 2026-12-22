import {
  ListItemButton,
  ListItemText,
  Tooltip,
  Typography,
} from "@mui/material";
import { CSSProperties, JSX, useEffect, useRef } from "react";
import {
  canToggleValue,
  getDisplayCount,
  getSelectedValueClassName,
  getValueTooltip,
} from "../../../../common/categories/views/select/utils";
import { VIEW_KIND } from "../../../../common/categories/views/types";
import { CategoryKey } from "../../../../common/entities";
import { OnFilterFn } from "../../../../hooks/useCategoryFilter";
import { SELECT_CATEGORY_KEY } from "../../../../providers/exploreState/constants";
import { POPPER_PROPS } from "../../../../styles/common/mui/popper";
import { TYPOGRAPHY_PROPS } from "../../../../styles/common/mui/typography";
import { TEST_IDS } from "../../../../tests/testIds";
import { FILTER_TOOLTIP_SLOT_PROPS } from "../../common/constants";
import { FilterMenuSearchMatch } from "../../common/entities";
import { HighlightedLabel } from "../HighlightedLabel/highlightedLabel";
import { Checkbox } from "../views/select/components/Checkbox/checkbox";

interface Props {
  categoryKey: CategoryKey;
  categorySection?: string;
  matchedItem: FilterMenuSearchMatch;
  onFilter: OnFilterFn;
  onUpdateItemSizeByItemKey: (itemKey: unknown, itemSize: number) => void;
  style: CSSProperties;
}

/**
 * Filter menu list item: a value with a checkbox, highlighted label and count, which toggles the value when clicked. On a category with a fixed filter, the value carries its selected state as `data-status` and a class name: a fixed value is ticked and does nothing when clicked; an excluded value does nothing when clicked; and an excluded or not applied value shows a count of zero and has a tooltip that says why it can't be applied. The count is hidden for the saved filters category. Records its height for the list.
 * @param props - Component props.
 * @param props.categoryKey - Category key, passed to onFilter.
 * @param props.categorySection - Category section label, passed to onFilter.
 * @param props.matchedItem - Value matching the search, with its matched label ranges.
 * @param props.onFilter - Function invoked when the value is clicked.
 * @param props.onUpdateItemSizeByItemKey - Function invoked with the value key and measured height.
 * @param props.style - Virtualized list item style; its height is not applied.
 * @returns The list item.
 */
export default function VariableSizeListItem({
  categoryKey,
  categorySection,
  matchedItem,
  onFilter,
  onUpdateItemSizeByItemKey,
  style,
}: Props): JSX.Element {
  const listItemRef = useRef<HTMLDivElement>(null);
  const { labelRanges, value } = matchedItem;
  const { key, label, selected } = value;
  // Strip height so the variable-size list can drive item height via
  // onUpdateItemSizeByItemKey, without mutating the parent-owned style prop.
  const { height: _height, ...itemStyle } = style;

  // Sets map of list item key to its height.
  useEffect(() => {
    onUpdateItemSizeByItemKey(key, listItemRef.current?.clientHeight || 0);
  }, [key, onUpdateItemSizeByItemKey]);

  const handleItemClicked = (): void => {
    // A fixed value is always selected, and an excluded value can't be selected, so clicking either does nothing.
    if (!canToggleValue(value)) return;
    onFilter(categoryKey, key, !selected, categorySection, VIEW_KIND.SELECT);
  };

  return (
    <Tooltip
      arrow
      describeChild
      disableInteractive
      placement={POPPER_PROPS.PLACEMENT.RIGHT}
      slotProps={FILTER_TOOLTIP_SLOT_PROPS}
      title={getValueTooltip(value)}
    >
      <ListItemButton
        // The button is the term's one tab stop, so it carries the selected state; its checkbox is out of the tab order.
        aria-pressed={selected}
        className={getSelectedValueClassName(value)}
        data-status={value.selectedState}
        data-testid={TEST_IDS.FILTER_ITEM}
        ref={listItemRef}
        onClick={handleItemClicked}
        selected={selected}
        style={itemStyle}
      >
        <Checkbox checked={selected} />
        <ListItemText
          disableTypography
          primary={
            <HighlightedLabel
              label={label}
              ranges={labelRanges}
              testId={TEST_IDS.FILTER_TERM}
            />
          }
          secondary={
            categoryKey !== SELECT_CATEGORY_KEY.SAVED_FILTERS && (
              <Typography
                color={TYPOGRAPHY_PROPS.COLOR.INK_LIGHT}
                data-testid={TEST_IDS.FILTER_COUNT}
                variant={TYPOGRAPHY_PROPS.VARIANT.BODY_SMALL_400}
              >
                {getDisplayCount(value)}
              </Typography>
            )
          }
        />
      </ListItemButton>
    </Tooltip>
  );
}
