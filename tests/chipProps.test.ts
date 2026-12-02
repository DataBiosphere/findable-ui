import type { ChipProps } from "@mui/material";
import { CHIP_PROPS } from "../src/styles/common/mui/chip";

describe("deprecated CHIP_PROPS", () => {
  it("should keep its values", () => {
    expect(CHIP_PROPS.COLOR.SUCCESS).toBe("success");
    expect(CHIP_PROPS.SIZE.SMALL).toBe("small");
    expect(CHIP_PROPS.VARIANT.FILLED).toBe("filled");
  });

  it("should not compile a removed or unknown key", () => {
    // `npm run test-compile` enforces these: each value is typed as its literal, so a key that doesn't exist is a type
    // error in an app, not an `undefined` that draws the wrong chip. Jest only transpiles, so it checks the values.
    // @ts-expect-error -- The `status` variant is removed; apps use `StatusChip`.
    expect(CHIP_PROPS.VARIANT.STATUS).toBeUndefined();
    // @ts-expect-error -- The `ntag` variant is removed; apps use `NTagChip`.
    expect(CHIP_PROPS.VARIANT.N_TAG).toBeUndefined();
    // @ts-expect-error -- The `filterTag` variant is removed; findable-ui's `FilterTag` uses `FilterChip`.
    expect(CHIP_PROPS.VARIANT.FILTER_TAG).toBeUndefined();
    // @ts-expect-error -- `DEFAULT` was never a variant.
    expect(CHIP_PROPS.VARIANT.DEFAULT).toBeUndefined();
  });
});

describe("removed custom Chip variants", () => {
  it("should not compile as Chip variants", () => {
    // `npm run test-compile` enforces these: an app's `<Chip variant="ntag">` is a type error, not an unstyled chip.
    // They also guard the theme, whose variant entries take `ChipProps`, so an entry for either no longer compiles.
    // @ts-expect-error -- The `ntag` variant is removed; apps use `NTagChip`.
    const nTag: ChipProps["variant"] = "ntag";
    // @ts-expect-error -- The `filterTag` variant is removed; findable-ui's `FilterTag` uses `FilterChip`.
    const filterTag: ChipProps["variant"] = "filterTag";
    expect([nTag, filterTag]).toEqual(["ntag", "filterTag"]);
  });
});
