import type { CSSProperties, ReactNode, Ref } from "react";

/**
 * Props for the EntitiesLayout component.
 */
export interface EntitiesLayoutProps {
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
  style?: CSSProperties; // Required for Fade component. See https://mui.com/material-ui/transitions/#child-requirement.
}
