import { AutocompleteRenderInputParams } from "@mui/material";
import { JSX } from "react";
import { ClearInputAdornment } from "../../../../../common/OutlinedInput/components/InputAdornment/components/ClearInputAdornment/clearInputAdornment";
import { SearchInputAdornment } from "../../../../../common/OutlinedInput/components/InputAdornment/components/SearchInputAdornment/searchInputAdornment";
import { StyledOutlinedInput } from "../../../../../common/OutlinedInput/outlinedInput.styles";
import { useAutocomplete } from "../../context/hook";
import { ARIA_LABEL, TEXT_FIELD_PROPS } from "./constants";
import { isButtonIn } from "./utils";

/**
 * Search all filters input, with a search adornment and a clear button that invokes the autocomplete context's onClear. The clear button shows while the autocomplete is open: always in the popper drawer, otherwise only with a search term.
 * The clear button is out of the tab order, so Tab moves from the input to the next control; Escape clears the search from the keyboard.
 * @param props - Component props, the Mui Autocomplete input params; the input label slot props are not applied.
 * @returns The search all filters input.
 */
export const OutlinedInput = (
  props: AutocompleteRenderInputParams,
): JSX.Element => {
  // The input slot props go on the input root and the html input slot props, which carry the combobox role, on the input element; the input label slot props are not applied.
  const {
    slotProps: { htmlInput, input },
    ...outlinedInputProps
  } = props;
  const { onClear, open, searchTerm, surfaceType } = useAutocomplete();
  return (
    <StyledOutlinedInput
      {...TEXT_FIELD_PROPS}
      {...input}
      {...outlinedInputProps}
      inputProps={htmlInput}
      endAdornment={
        <ClearInputAdornment
          in={isButtonIn(surfaceType, searchTerm, open)}
          label={ARIA_LABEL.CLEAR_SEARCH}
          onClick={onClear}
          tabIndex={-1}
        />
      }
      hasValue={!!searchTerm}
      startAdornment={<SearchInputAdornment />}
    />
  );
};
