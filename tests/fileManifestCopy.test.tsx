import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import { fireEvent, render, screen } from "@testing-library/react";
import { createAppTheme } from "../src/theme/theme";

const copy = jest.fn();
const MANIFEST_URL = "https://example.com/manifest.tsv";
const SPREADSHEET_URL = "https://example.com/metadata.tsv";

jest.unstable_mockModule("copy-to-clipboard", () => ({ default: copy }));
jest.unstable_mockModule("../src/hooks/useDownloadStatus", () => ({
  useDownloadStatus: jest.fn(() => ({ disabled: false, message: null })),
}));
jest.unstable_mockModule("../src/providers/loginGuard/hook", () => ({
  useLoginGuard: jest.fn(() => ({ requireLogin: jest.fn() })),
}));
jest.unstable_mockModule(
  "../src/hooks/useFileManifest/useFileManifestDownload",
  () => ({
    useFileManifestDownload: jest.fn(() => ({
      fileName: "manifest.tsv",
      isIdle: false,
      isLoading: false,
      manifestURL: MANIFEST_URL,
      requestManifest: jest.fn(),
    })),
  }),
);
jest.unstable_mockModule(
  "../src/hooks/useFileManifest/useFileManifestSpreadsheet",
  () => ({
    useFileManifestSpreadsheet: jest.fn(() => ({
      fileName: "metadata.tsv",
      isIdle: false,
      isLoading: false,
      requestManifest: jest.fn(),
      spreadsheetUrl: SPREADSHEET_URL,
    })),
  }),
);

const { FileManifestDownload } =
  await import("../src/components/Export/components/ManifestDownload/components/ManifestDownloadEntity/components/FileManifestDownload/fileManifestDownload");
const { FileManifestSpreadsheet } =
  await import("../src/components/Export/components/ManifestDownload/components/ManifestDownloadEntity/components/FileManifestSpreadsheet/fileManifestSpreadsheet");
const { COPY_OPTIONS } =
  await import("../src/components/common/CopyToClipboard/constants");

describe("file manifest copy buttons", () => {
  beforeEach(() => {
    copy.mockClear();
  });

  // The download control is a link, so the copy control is the only button.
  it.each([
    ["FileManifestDownload", FileManifestDownload, MANIFEST_URL],
    ["FileManifestSpreadsheet", FileManifestSpreadsheet, SPREADSHEET_URL],
  ])("%s should copy its URL with the copy options", (_, Component, url) => {
    render(
      <ThemeProvider theme={createAppTheme()}>
        <Component filters={[]} />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(copy).toHaveBeenCalledWith(url, COPY_OPTIONS);
  });
});
