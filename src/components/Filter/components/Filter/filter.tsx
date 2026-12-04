import { Paper } from "@mui/material";
import { JSX, useId, useRef, useState } from "react";
import { isRangeCategoryView } from "../../../../common/categories/views/range/typeGuards";
import { PAPER_PROPS } from "../../../../styles/common/mui/paper";
import { TEST_IDS } from "../../../../tests/testIds";
import { PopperProvider } from "../../../common/Popper/provider/provider";
import {
  getCloseHandler,
  getFocusOnOpenHandler,
  getKeyDownHandler,
  getModalContainer,
} from "../../common/focus";
import { FilterLabel } from "../FilterLabel/filterLabel";
import { FilterMenu } from "../FilterMenu/filterMenu";
import { FilterRange } from "../FilterRange/filterRange";
import { IconButton } from "../surfaces/drawer/components/IconButton/iconButton";
import { SURFACE_TYPE } from "../surfaces/types";
import { Backdrop } from "./components/Backdrop/backdrop";
import { ClickAway } from "./components/ClickAway/clickAway";
import { DrawerTransition } from "./components/DrawerTransition/drawerTransition";
import { MenuTransition } from "./components/MenuTransition/menuTransition";
import { POPPER_PROPS } from "./components/Popper/constants";
import { FilterLabelRefContext } from "./context";
import { StyledPopper } from "./filter.styles";
import { FilterProps } from "./types";
import { getCloseCategoryLabel, getPopperOptions } from "./utils";

/**
 * Category filter: a label button that opens the category's filter panel, followed by the given tags.
 * The panel is a non-modal dialog, showing a range form for range categories and a menu of values otherwise. In the drawer it slides in over a backdrop with a close button, and closing it from the backdrop, with Escape, or with the close button also invokes closeAncestor.
 * Otherwise it grows as a menu below its label, kept clear of the header. The page and the sidebar scroll while it is open: it follows its label, and hides while the label is scrolled out of view. A click away from it, which still reaches what it lands on, or Escape closes it, and its label toggles it.
 * Focus moves to the panel's first control as it opens (or stays on its search box), and Tab flows on from its edges as if the panel sat right after its label: Tab from its last control closes it and moves to what follows the label, and Shift+Tab from its first control returns to the label. Escape, or closing it from its own close control, returns focus to the label, as does removing the last of the tags when they are `FilterTags`. When the label sits in a MUI dialog, the panel renders inside the dialog, so the dialog's focus trap doesn't pull focus back out of it.
 * TODO(cc) refactor: build tags from categoryView for selected values.
 * TODO(cc) tests: add tests for selected values (rending of tags) for select and range categories.
 * @param props - Component props.
 * @param props.categorySection - Category section label, passed to onFilter.
 * @param props.categoryView - Category view to filter.
 * @param props.closeAncestor - Function invoked after the panel is closed in the drawer: from its backdrop, with Escape, or with its close button.
 * @param props.onFilter - Function invoked when a filter value is toggled or a range is submitted.
 * @param props.surfaceType - Filter surface type.
 * @param props.tags - Content rendered after the panel, e.g. filter tags.
 * @param props.trackFilterOpened - Function invoked with the category when the panel is opened.
 * @returns The filter.
 */
export const Filter = ({
  categorySection,
  categoryView,
  closeAncestor,
  onFilter,
  surfaceType,
  tags,
  trackFilterOpened,
}: FilterProps): JSX.Element => {
  const isDrawer = surfaceType === SURFACE_TYPE.DRAWER;
  const isRangeView = isRangeCategoryView(categoryView);
  // Generated per instance: one Filter renders per category, and the drawer and
  // sidebar surfaces can both be mounted at once.
  const panelId = useId();
  // The dialog the label sits in, if any, found when the panel opens. Kept after
  // it closes, so the panel doesn't move to the body during its exit transition.
  const [container, setContainer] = useState<HTMLElement | null>(null);
  // The label, where focus returns once the last of the category's tags is removed.
  const labelRef = useRef<HTMLButtonElement>(null);
  return (
    <PopperProvider>
      {({ anchorEl, onClose, onOpen, open }): JSX.Element => {
        const TransitionComponent = isDrawer
          ? DrawerTransition
          : MenuTransition;
        const closeFromPanel = getCloseHandler(panelId, anchorEl, onClose);
        return (
          <>
            <FilterLabel
              annotation={categoryView.annotation}
              count={isRangeView ? undefined : categoryView.values.length}
              disabled={categoryView.isDisabled}
              isOpen={open}
              label={categoryView.label}
              onClick={(e) => {
                if (open) return onClose();
                setContainer(getModalContainer(e.currentTarget));
                onOpen(e);
                trackFilterOpened?.({ category: categoryView.key });
              }}
              panelId={panelId}
              ref={labelRef}
              surfaceType={surfaceType}
            />
            {isDrawer && (
              <Backdrop
                onClick={() => {
                  onClose();
                  closeAncestor?.();
                }}
                open={open}
              />
            )}
            <StyledPopper
              {...POPPER_PROPS}
              anchorEl={anchorEl}
              aria-label={categoryView.label}
              container={container}
              data-testid={TEST_IDS.FILTER_POPOVER}
              id={panelId}
              open={open}
              popperOptions={open ? getPopperOptions(surfaceType) : undefined}
              // Popper defaults its root to role="tooltip", which would have
              // the label's aria-controls resolve to a tooltip. The label
              // declares aria-haspopup="dialog", and this is a non-modal
              // dialog, without a focus trap.
              role="dialog"
              surfaceType={surfaceType}
            >
              {({ placement, TransitionProps }): JSX.Element => {
                return (
                  <ClickAway
                    anchorEl={anchorEl}
                    disabled={isDrawer}
                    onClose={onClose}
                    onEscape={closeFromPanel}
                    open={open}
                  >
                    <TransitionComponent
                      {...TransitionProps}
                      onEntering={getFocusOnOpenHandler(isDrawer)}
                      placement={placement}
                    >
                      <Paper
                        onKeyDown={getKeyDownHandler(anchorEl, onClose)}
                        variant={PAPER_PROPS.VARIANT.MENU}
                      >
                        {isDrawer && (
                          <IconButton
                            aria-label={getCloseCategoryLabel(
                              categoryView.label,
                            )}
                            onClick={() => {
                              onClose();
                              closeAncestor?.();
                            }}
                          />
                        )}
                        {isRangeView ? (
                          <FilterRange
                            categoryKey={categoryView.key}
                            categoryLabel={categoryView.label}
                            categorySection={categorySection}
                            max={categoryView.max}
                            min={categoryView.min}
                            selectedMax={categoryView.selectedMax}
                            selectedMin={categoryView.selectedMin}
                            onCloseFilter={closeFromPanel}
                            onFilter={onFilter}
                            surfaceType={surfaceType}
                            unit={categoryView.unit}
                          />
                        ) : (
                          <FilterMenu
                            categoryKey={categoryView.key}
                            categoryLabel={categoryView.label}
                            categorySection={categorySection}
                            onCloseFilter={closeFromPanel}
                            onFilter={onFilter}
                            surfaceType={surfaceType}
                            values={categoryView.values}
                          />
                        )}
                      </Paper>
                    </TransitionComponent>
                  </ClickAway>
                );
              }}
            </StyledPopper>
            <FilterLabelRefContext.Provider value={labelRef}>
              {tags}
            </FilterLabelRefContext.Provider>
          </>
        );
      }}
    </PopperProvider>
  );
};
