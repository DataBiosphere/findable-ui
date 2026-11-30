import type { JSX } from "react";
import { Layout } from "./filtersLayout.styles";
import type { FiltersLayoutProps } from "./types";

/**
 * Layout for the data dictionary filters, sticky below the header and title; at narrow widths it is not sticky.
 * @param props - Component props.
 * @param props.children - Filters content.
 * @param props.ref - Ref forwarded to the layout element.
 * @returns The filters layout.
 */
export const FiltersLayout = ({
  children,
  ref,
  ...props
}: FiltersLayoutProps): JSX.Element => {
  return (
    <Layout ref={ref} {...props}>
      {children}
    </Layout>
  );
};
