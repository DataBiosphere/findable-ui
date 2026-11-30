import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import { fireEvent, render, screen } from "@testing-library/react";
import { createAppTheme } from "../src/theme/theme";

const copy = jest.fn();

jest.unstable_mockModule("copy-to-clipboard", () => ({ default: copy }));

const { Code } = await import("../src/components/common/Code/code");
const { COPY_OPTIONS } =
  await import("../src/components/common/CopyToClipboard/constants");

const CODE = "npm install @databiosphere/findable-ui";

describe("Code", () => {
  it("should copy its code with the copy options when clicked", () => {
    render(
      <ThemeProvider theme={createAppTheme()}>
        <Code code={CODE} />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByText(CODE));
    expect(copy).toHaveBeenCalledWith(CODE, COPY_OPTIONS);
  });
});
