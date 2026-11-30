import { Button, TableBody, TableCell, TableRow, Tooltip } from "@mui/material";
import copy from "copy-to-clipboard";
import { JSX } from "react";
import { Filters } from "../../../../../../../../common/entities";
import { BUTTON_PRESETS } from "../../../../../../../../contracts/mui/Button/presets";
import { useDownloadStatus } from "../../../../../../../../hooks/useDownloadStatus";
import { useFileManifestSpreadsheet } from "../../../../../../../../hooks/useFileManifest/useFileManifestSpreadsheet";
import { ButtonGroup } from "../../../../../../../common/ButtonGroup/buttonGroup";
import { COPY_OPTIONS } from "../../../../../../../common/CopyToClipboard/constants";
import {
  ContentCopyIconSmall,
  DownloadIconSmall,
} from "../../../../../../../common/CustomIcon/common/constants";
import {
  FluidPaper,
  GridPaper,
} from "../../../../../../../common/Paper/paper.styles";
import {
  Loading,
  LOADING_PANEL_STYLE,
} from "../../../../../../../Loading/loading";
import { GridTable } from "../../../../../../../Table/common/gridTable.styles";
import { TOOLTIP_PROPS } from "../../constants";
import {
  SectionTitle,
  TableContainer,
} from "../../manifestDownloadEntity.styles";

/**
 * Props for the FileManifestSpreadsheet component.
 */
export interface FileManifestSpreadsheetProps {
  filters: Filters;
}

/**
 * Metadata spreadsheet download. Shows a "Request link" button, disabled under
 * a loading overlay while the request runs, until the request completes; then
 * download and copy buttons with the file name, or a message that the metadata
 * is not available. The button is disabled while downloads are disabled during
 * indexing, with a tooltip saying so.
 * @param props - Component props.
 * @param props.filters - Filters for the spreadsheet.
 * @returns The metadata section.
 */
export const FileManifestSpreadsheet = ({
  filters,
}: FileManifestSpreadsheetProps): JSX.Element => {
  const { disabled, message } = useDownloadStatus();
  const {
    fileName,
    isIdle = false,
    isLoading = false,
    requestManifest,
    spreadsheetUrl,
  } = useFileManifestSpreadsheet(filters) || {};

  return (
    <FluidPaper>
      <GridPaper>
        <SectionTitle>Metadata</SectionTitle>
        <TableContainer>
          <Loading
            loading={isLoading}
            panelStyle={LOADING_PANEL_STYLE.INHERIT}
          />
          <GridTable gridTemplateColumns="auto 1fr">
            <TableBody>
              <TableRow>
                {isIdle || isLoading ? (
                  <TableCell>
                    <Tooltip {...TOOLTIP_PROPS} title={message}>
                      <span>
                        <Button
                          {...BUTTON_PRESETS.PRIMARY_CONTAINED}
                          disabled={disabled || isLoading}
                          onClick={() => requestManifest?.()}
                        >
                          Request link
                        </Button>
                      </span>
                    </Tooltip>
                  </TableCell>
                ) : (
                  <>
                    {spreadsheetUrl && (
                      <TableCell>
                        <ButtonGroup
                          Buttons={[
                            <Button
                              key="download"
                              download
                              href={spreadsheetUrl}
                            >
                              <DownloadIconSmall />
                            </Button>,
                            <Button
                              key="copy"
                              onClick={() => copy(spreadsheetUrl, COPY_OPTIONS)}
                            >
                              <ContentCopyIconSmall />
                            </Button>,
                          ]}
                        />
                      </TableCell>
                    )}
                    <TableCell>
                      {spreadsheetUrl
                        ? fileName
                        : "The metadata is not available for this project."}
                    </TableCell>
                  </>
                )}
              </TableRow>
            </TableBody>
          </GridTable>
        </TableContainer>
      </GridPaper>
    </FluidPaper>
  );
};
