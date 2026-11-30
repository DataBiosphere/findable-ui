import { render } from "@testing-library/react";
import { GOOGLE_SIGN_IN_PROVIDER } from "../src/google/config";

const GOOGLE_BRAND_FILLS = ["#4285F4", "#34A853", "#FBBC05", "#EA4335"];

describe("GoogleIcon", () => {
  it("renders the Google sign-in provider's icon in Google's four brand colours", () => {
    const { container } = render(<>{GOOGLE_SIGN_IN_PROVIDER.icon}</>);

    const fills = Array.from(container.querySelectorAll("svg path")).map(
      (path) => path.getAttribute("fill"),
    );

    expect(fills).toEqual(GOOGLE_BRAND_FILLS);
  });
});
