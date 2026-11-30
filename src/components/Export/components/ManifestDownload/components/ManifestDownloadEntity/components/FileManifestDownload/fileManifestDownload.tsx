import { Button, TableBody, TableCell, TableRow, Tooltip } from "@mui/material";
import copy from "copy-to-clipboard";
import { JSX } from "react";
import { Filters } from "../../../../../../../../common/entities";
import { BUTTON_PRESETS } from "../../../../../../../../contracts/mui/Button/presets";
import { useDownloadStatus } from "../../../../../../../../hooks/useDownloadStatus";
import { useFileManifestDownload } from "../../../../../../../../hooks/useFileManifest/useFileManifestDownload";
import { useLoginGuard } from "../../../../../../../../providers/loginGuard/hook";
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
import { trackDatasetFileManifestRequested } from "../../../../../../common/tracking";
import { TOOLTIP_PROPS } from "../../constants";
import {
  SectionTitle,
  TableContainer,
} from "../../manifestDownloadEntity.styles";

/**
 * Props for the FileManifestDownload component.
 */
export interface FileManifestDownloadProps {
  filters: Filters;
}

/**
 * File manifest download. Shows a "Request link" button, disabled under a
 * loading overlay while the request runs, until the request completes; then
 * download and copy buttons with the file name, or a message that the manifest
 * is not available. Requesting the link tracks the request in analytics, after
 * prompting the user to log in when exports require it and they are not logged
 * in. The button is disabled while downloads are disabled during indexing, with
 * a tooltip saying so.
 * @param props - Component props.
 * @param props.filters - Filters for the manifest.
 * @returns The file manifest section.
 */
export const FileManifestDownload = ({
  filters,
}: FileManifestDownloadProps): JSX.Element => {
  const { disabled, message } = useDownloadStatus();
  const { fileName, isIdle, isLoading, manifestURL, requestManifest } =
    useFileManifestDownload(filters);

  // Prompt user for login before download and copy, if required.
  const { requireLogin } = useLoginGuard();

  return (
    <FluidPaper>
      <GridPaper>
        <SectionTitle>File Manifest</SectionTitle>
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
                          onClick={(): void => {
                            requireLogin(() => {
                              trackDatasetFileManifestRequested();
                              requestManifest();
                            });
                          }}
                        >
                          Request link
                        </Button>
                      </span>
                    </Tooltip>
                  </TableCell>
                ) : (
                  <>
                    {manifestURL && (
                      <TableCell>
                        <ButtonGroup
                          Buttons={[
                            <Button key="download" download href={manifestURL}>
                              <DownloadIconSmall />
                            </Button>,
                            <Button
                              key="copy"
                              onClick={() => copy(manifestURL, COPY_OPTIONS)}
                            >
                              <ContentCopyIconSmall />
                            </Button>,
                          ]}
                        />
                      </TableCell>
                    )}
                    <TableCell>
                      {manifestURL
                        ? fileName
                        : "The manifest is not available for this project."}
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
