import type { ListItemButtonProps } from "@mui/material";
import type { JSX } from "react";
import type { BaseComponentProps, TestIdProps } from "../../../../../../types";
import { StyledListItemButton } from "./listItemButton.styles";

/**
 * Select list item button.
 * @param props - Component props, passed through to the Mui ListItemButton component, including an optional ref forwarded to the button element.
 * @param props.className - Class name applied to the button.
 * @param props.testId - Test id, set as the button's data-testid attribute.
 * @returns The list item button.
 */
export const ListItemButton = ({
  className,
  testId,
  ...props /* MuiListItemButtonProps, including "ref" */
}: BaseComponentProps & ListItemButtonProps & TestIdProps): JSX.Element => {
  return (
    <StyledListItemButton
      className={className}
      data-testid={testId}
      {...props}
    />
  );
};
