import { jest } from "@jest/globals";
import { renderHook } from "@testing-library/react";
import type { EntityConfig } from "../src/config/entities";
import { EXPLORE_MODE } from "../src/hooks/useExploreMode/types";

/**
 * Returns a minimal server-side entity config for the given route.
 * @param route - Entity list type.
 * @returns Entity config.
 */
function makeEntityConfig(route: string): EntityConfig {
  return {
    apiPath: `index/${route}`,
    detail: { staticLoad: false },
    exploreMode: EXPLORE_MODE.SS_FETCH_SS_FILTERING,
    route,
  } as EntityConfig;
}

const ENTITIES = [makeEntityConfig("projects"), makeEntityConfig("files")];

jest.unstable_mockModule("../src/hooks/useCatalog", () => ({
  useCatalog: jest.fn(() => "dcp1"),
}));
jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({ config: { entities: ENTITIES } })),
}));

const { useEntityService } = await import("../src/hooks/useEntityService");

describe("useEntityService", () => {
  it("returns the service for the entity list type it is given", () => {
    const { result } = renderHook(() => useEntityService("files"));

    expect(result.current.path).toBe("index/files");
    expect(result.current.catalog).toBe("dcp1");
  });

  it("throws when no entity has the given entity list type", () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);

    expect(() => renderHook(() => useEntityService("samples"))).toThrow(
      "No entity config found with name: samples",
    );
  });
});
