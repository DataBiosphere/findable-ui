import type { JSX } from "react";
import { Layout } from "./entitiesLayout.styles";
import type { EntitiesLayoutProps } from "./types";

/**
 * Layout for the data dictionary entities, in the grid row below the sticky filters.
 * @param props - Component props.
 * @param props.children - Entities content.
 * @param props.ref - Ref forwarded to the layout element.
 * @returns The entities layout.
 */
export const EntitiesLayout = ({
  children,
  ref,
  ...props
}: EntitiesLayoutProps): JSX.Element => {
  return (
    <Layout ref={ref} {...props}>
      {children}
    </Layout>
  );
};
