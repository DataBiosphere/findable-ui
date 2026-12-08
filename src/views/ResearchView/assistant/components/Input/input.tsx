import { IconButton, InputBase, Stack } from "@mui/material";
import { JSX } from "react";
import { UpArrowIcon } from "../../../../../components/common/CustomIcon/components/UpArrowIcon/upArrowIcon";
import { ICON_BUTTON_PROPS } from "../../../../../styles/common/mui/iconButton";
import { STACK_PROPS } from "../../../../../styles/common/mui/stack";
import { SVG_ICON_PROPS } from "../../../../../styles/common/mui/svgIcon";
import { ARIA_LABEL, INPUT_BASE_PROPS } from "./constants";
import { useControlledInput } from "./hooks/UseControlledInput/hook";
import { useKeyShortCuts } from "./hooks/UseKeyShortCuts/hook";
import { StyledBox, StyledPaper } from "./input.styles";
import { InputProps } from "./types";

/**
 * Renders an input component for the research panel.
 * @param props - Component props.
 * @param props.disabled - Disabled state of the input, which is derived from the loading state of the query.
 * @returns Research panel input component.
 */
export const Input = ({ disabled, ...props }: InputProps): JSX.Element => {
  const { inputRef, onChange, setValue, value } = useControlledInput();
  const { onKeyDown } = useKeyShortCuts(setValue);
  return (
    <StyledBox>
      <StyledPaper elevation={0}>
        <InputBase
          {...INPUT_BASE_PROPS}
          inputRef={inputRef}
          onChange={onChange}
          onKeyDown={onKeyDown}
          value={value}
          {...props}
        />
        <Stack direction={STACK_PROPS.DIRECTION.ROW} sx={{ gap: 2 }}>
          <IconButton
            aria-label={ARIA_LABEL.SUBMIT}
            color={ICON_BUTTON_PROPS.COLOR.SECONDARY}
            disabled={disabled}
            size={ICON_BUTTON_PROPS.SIZE.XSMALL}
            type="submit"
          >
            <UpArrowIcon fontSize={SVG_ICON_PROPS.FONT_SIZE.SMALL} />
          </IconButton>
        </Stack>
      </StyledPaper>
    </StyledBox>
  );
};
