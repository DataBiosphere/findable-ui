import { render } from "@testing-library/react";
import { createRef } from "react";
import { Socials } from "../src/components/common/Socials/socials";

describe("Socials ref", () => {
  // React 19 passes ref as a regular prop, so with forwardRef removed the ref
  // must still reach the container holding the social links.
  it("should forward ref to the container element", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<Socials ref={ref} socials={[]} />);
    expect(ref.current).toBe(container.firstChild);
  });
});
