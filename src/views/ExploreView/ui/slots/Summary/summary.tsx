import { Typography } from "@mui/material";
import { Fragment, JSX } from "react";
import { TYPOGRAPHY_PROPS } from "../../../../../styles/common/mui/typography";
import { TEST_IDS } from "../../../../../tests/testIds";
import { useQuery } from "./query/useQuery";
import { StyledDot, StyledGrid } from "./summary.styles";
import type { SummaryProps } from "./types";

/**
 * Entity list summary, for an entity's summary slot: fetches the summary, and renders each of its counts and, when it
 * has one, its label, separated by dots. Needs the app's QueryClientProvider.
 * @typeParam R - The app's summary response type, which `mapResponse` maps.
 * @param props - Component props.
 * @param props.apiPath - Path of the summary endpoint, e.g. `index/summary`.
 * @param props.entityListType - Entity list type of the entity whose slot holds the summary; the summary is for its filters.
 * @param props.className - Class name applied to the summary grid.
 * @param props.mapResponse - Maps the summary response to the [count, label] pairs to render.
 * @returns The summary, or null until the first summary response arrives.
 */
export const Summary = <R,>({
  apiPath,
  className,
  entityListType,
  mapResponse,
}: SummaryProps<R>): JSX.Element | null => {
  const { data } = useQuery<R>(apiPath, entityListType);

  if (!data) return null;

  return (
    <StyledGrid
      className={className}
      container
      data-testid={TEST_IDS.ENTITY_SUMMARY}
      spacing={1}
    >
      {mapResponse(data).map(([count, label], i) => (
        <Fragment key={i}>
          {i !== 0 && <StyledDot />}
          <Typography variant={TYPOGRAPHY_PROPS.VARIANT.BODY_SMALL_500}>
            {count}
          </Typography>
          {label && (
            <Typography
              color={TYPOGRAPHY_PROPS.COLOR.INK_LIGHT}
              variant={TYPOGRAPHY_PROPS.VARIANT.BODY_SMALL_400}
            >
              {label}
            </Typography>
          )}
        </Fragment>
      ))}
    </StyledGrid>
  );
};
