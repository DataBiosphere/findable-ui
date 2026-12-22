import {
  ListItemButton,
  ListItemText,
  ListSubheader,
  Tooltip,
  Typography,
} from "@mui/material";
import { CSSProperties, JSX, useEffect, useRef } from "react";
import {
  getDisplayCount,
  getValueTooltip,
} from "../../../../../../common/categories/views/select/utils";
import { OnFilterFn } from "../../../../../../hooks/useCategoryFilter";
import { POPPER_PROPS } from "../../../../../../styles/common/mui/popper";
import { TYPOGRAPHY_PROPS } from "../../../../../../styles/common/mui/typography";
import { TEST_IDS } from "../../../../../../tests/testIds";
import { StyledVisuallyHidden } from "../../../../../common/VisuallyHidden/visuallyHidden.styles";
import { FILTER_TOOLTIP_SLOT_PROPS } from "../../../../common/constants";
import { FilterNoResultsFound } from "../../../FilterNoResultsFound/filterNoResultsFound";
import { HighlightedLabel } from "../../../HighlightedLabel/highlightedLabel";
import { Checkbox } from "../../../views/select/components/Checkbox/checkbox";
import { ITEM_TYPE, SearchAllFiltersDynamicItem } from "../../common/entities";
import { getValueItemClassName, toggleValue } from "../../common/utils";

interface Props {
  highlighted: boolean;
  id: string;
  item: SearchAllFiltersDynamicItem;
  onFilter: OnFilterFn;
  onUpdateItemSizeByItemKey: (key: string, size: number) => void;
  searchTerm?: string;
  style: CSSProperties;
}

/**
 * Search all filters list item: a value option with a checkbox, highlighted label and count that toggles the value when clicked; on a category with a fixed filter, the value carries its selected state as `data-status` and a class name, a fixed value is ticked and does nothing when clicked, an excluded value does nothing when clicked, and an excluded or not applied value shows a count of zero and has a tooltip that says why it can't be applied; a category header; or a no results message. Records its height for the list.
 * A value option is in the tab order, so Tab moves through the terms; it also shows the focus style while keyboard highlighted from the search input. Its accessible name includes its category, hidden on screen, as screen readers don't relate the option to the category header above it; the header is hidden from screen readers.
 * @param props - Component props.
 * @param props.highlighted - Whether the item is keyboard highlighted.
 * @param props.id - Value option id, referenced by the search input's aria-activedescendant.
 * @param props.item - List item.
 * @param props.onFilter - Function invoked with the value and search term when a value is clicked.
 * @param props.onUpdateItemSizeByItemKey - Function invoked with the item key and measured height.
 * @param props.searchTerm - Search term.
 * @param props.style - Virtualized list item style.
 * @returns The list item.
 */
export default function VariableSizeListItem({
  highlighted,
  id,
  item,
  onFilter,
  onUpdateItemSizeByItemKey,
  searchTerm,
  style,
}: Props): JSX.Element {
  const { key } = item;
  const listItemRef = useRef<HTMLElement | null>(null);

  const setRef = (e: HTMLElement | null): void => {
    listItemRef.current = e;
  };

  // Sets map of list item key to its height.
  useEffect(() => {
    onUpdateItemSizeByItemKey(key, listItemRef.current?.clientHeight || 0);
  }, [key, onUpdateItemSizeByItemKey]);

  if (item.type === ITEM_TYPE.VALUE) {
    const { categoryLabel, matchRanges, value } = item;
    const { label, selected } = value;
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
          aria-selected={selected}
          className={getValueItemClassName(value, highlighted)}
          data-status={value.selectedState}
          data-testid={TEST_IDS.FILTER_ITEM}
          id={id}
          ref={setRef}
          key={key}
          onClick={(): void => toggleValue(item, onFilter, searchTerm)}
          role="option"
          selected={selected}
          style={style}
        >
          <Checkbox checked={selected} />
          <ListItemText
            disableTypography
            primary={
              <>
                <HighlightedLabel
                  label={label}
                  ranges={matchRanges}
                  testId={TEST_IDS.FILTER_TERM}
                />
                <StyledVisuallyHidden>, {categoryLabel}</StyledVisuallyHidden>
              </>
            }
            secondary={
              <Typography
                color={TYPOGRAPHY_PROPS.COLOR.INK_LIGHT}
                data-testid={TEST_IDS.FILTER_COUNT}
                variant={TYPOGRAPHY_PROPS.VARIANT.BODY_SMALL_400}
              >
                {getDisplayCount(value)}
              </Typography>
            }
          />
        </ListItemButton>
      </Tooltip>
    );
  } else if (item.type === ITEM_TYPE.CATEGORY) {
    return (
      <ListSubheader aria-hidden key={key} ref={setRef} style={style}>
        {item.categoryLabel}
      </ListSubheader>
    );
  } else {
    return <FilterNoResultsFound ref={setRef} />;
  }
}
