import { getQueryCallbackUrl } from "../src/hooks/authentication/session/useSessionActive";

describe("getQueryCallbackUrl", () => {
  it("returns the string when query is a non-empty same-origin path", () => {
    expect(getQueryCallbackUrl("/atlases")).toBe("/atlases");
  });

  it("preserves query string and fragment in the returned path", () => {
    expect(getQueryCallbackUrl("/atlases?tab=metadata#row-1")).toBe(
      "/atlases?tab=metadata#row-1",
    );
  });

  it("returns the first element when query is a string array", () => {
    expect(getQueryCallbackUrl(["/atlases", "/other"])).toBe("/atlases");
  });

  it("returns undefined when query is undefined", () => {
    expect(getQueryCallbackUrl(undefined)).toBeUndefined();
  });

  it("returns undefined when query is an empty string", () => {
    expect(getQueryCallbackUrl("")).toBeUndefined();
  });

  it("returns undefined when query is an empty array", () => {
    expect(getQueryCallbackUrl([])).toBeUndefined();
  });

  it("returns undefined when the first array element is empty", () => {
    expect(getQueryCallbackUrl(["", "/other"])).toBeUndefined();
  });

  it("rejects absolute http URLs (open-redirect guard)", () => {
    expect(getQueryCallbackUrl("https://evil.example/phish")).toBeUndefined();
    expect(getQueryCallbackUrl("http://evil.example/phish")).toBeUndefined();
  });

  it("rejects protocol-relative URLs (browsers treat as absolute)", () => {
    expect(getQueryCallbackUrl("//evil.example/phish")).toBeUndefined();
  });

  it("rejects values that do not start with '/'", () => {
    expect(getQueryCallbackUrl("atlases")).toBeUndefined();
    expect(getQueryCallbackUrl("javascript:alert(1)")).toBeUndefined();
  });

  it.each([
    ["a tab after the first slash", "/\t/evil.example/phish"],
    ["a newline after the first slash", "/\n/evil.example/phish"],
    ["a carriage return after the first slash", "/\r/evil.example/phish"],
    ["a backslash after the first slash", "/\\evil.example/phish"],
  ])(
    "rejects a value with %s, which resolves to another origin",
    (_, value) => {
      expect(getQueryCallbackUrl(value)).toBeUndefined();
    },
  );

  it.each([
    ["a '.' segment", "/.//evil.example/phish"],
    ["an encoded '.' segment", "/%2e//evil.example/phish"],
    ["a '..' segment", "/atlases/..//evil.example/phish"],
  ])(
    "rejects a value with %s whose resolved path starts with '//'",
    (_, value) => {
      expect(getQueryCallbackUrl(value)).toBeUndefined();
    },
  );

  it.each([
    ["an invalid host", "//["],
    ["a backslash before an invalid host", "/\\["],
    ["an invalid percent-encoded host", "//%"],
  ])("rejects a value with %s, which does not parse as a URL", (_, value) => {
    expect(getQueryCallbackUrl(value)).toBeUndefined();
  });

  it("returns the resolved path, not the raw value", () => {
    expect(getQueryCallbackUrl("/atlases/../projects?tab=1#row")).toBe(
      "/projects?tab=1#row",
    );
  });
});
