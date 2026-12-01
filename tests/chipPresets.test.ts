import { CHIP_PRESETS } from "../src/contracts/mui/Chip/presets";
import { CHIP_VARIANTS } from "../src/contracts/mui/Chip/theme";

describe("CHIP_PRESETS", () => {
  it("should have only the current preset names", () => {
    expect(Object.keys(CHIP_PRESETS).sort()).toEqual(["DEFAULT_OUTLINED"]);
  });

  it("should make DEFAULT_OUTLINED a default outlined chip", () => {
    expect(CHIP_PRESETS.DEFAULT_OUTLINED).toEqual({
      color: "default",
      variant: "outlined",
    });
  });

  it.each(Object.entries(CHIP_PRESETS))(
    "should give %s a color the theme styles, without conflicting with that entry",
    (_, preset) => {
      // As MUI matches a variant: every prop the entry names has the preset's value. Size and variant are not checked
      // unless the entry names them.
      // Entries matched by a callback on MUI's owner state, such as DELETABLE, name no prop values, so they're skipped.
      const styled = CHIP_VARIANTS.some(
        ({ props }) =>
          typeof props !== "function" &&
          props.color === preset.color &&
          Object.entries(props).every(
            ([key, value]) => preset[key as keyof typeof preset] === value,
          ),
      );
      expect(styled).toBe(true);
    },
  );
});
