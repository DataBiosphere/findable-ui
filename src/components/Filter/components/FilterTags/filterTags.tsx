import { JSX, useContext } from "react";
import { CategoryTag } from "../../../../common/entities";
import { useFocusAfterRemoval } from "../../../../hooks/useFocusAfterRemoval/hook";
import { FilterLabelRefContext } from "../Filter/context";
import { FilterTag as Tag } from "../FilterTag/filterTag";
import { FilterTags as Tags } from "./filterTags.styles";
import { getRemoveHandler } from "./utils";

/**
 * Props for the FilterTags component.
 */
export interface FilterTagsProps {
  tags?: CategoryTag[];
}

/**
 * Filter tags, one per tag. When a focused tag is removed, focus moves to the tag that takes its place, or the previous
 * tag when it was last, or, when no tag is left, to the enclosing `Filter`'s label.
 * @param props - Component props.
 * @param props.tags - Tags, each with a label and a remove function.
 * @returns The filter tags, or null when there are no tags.
 */
export const FilterTags = ({ tags }: FilterTagsProps): JSX.Element | null => {
  const labelRef = useContext(FilterLabelRefContext);
  // Called before the early return, so it is still mounted to move focus once the last tag is gone.
  const { containerRef, onRemoving } = useFocusAfterRemoval<HTMLSpanElement>();
  return tags && tags.length ? (
    <Tags ref={containerRef}>
      {tags.map(({ label, onRemove }, t) => (
        <Tag
          key={`${label}${t}`}
          label={label}
          onRemove={getRemoveHandler(onRemove, onRemoving, labelRef)}
        />
      ))}
    </Tags>
  ) : null;
};
