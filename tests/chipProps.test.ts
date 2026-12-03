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
    // @ts-expect-error -- `DEFAULT` was never a variant.
    expect(CHIP_PROPS.VARIANT.DEFAULT).toBeUndefined();
  });
});
