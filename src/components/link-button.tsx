"use client";

import type { ReactNode } from "react";
import NextLink from "next/link";
import { Button } from "@astryxdesign/core/Button";
import type { ButtonProps } from "@astryxdesign/core/Button";

// Client wrapper so the Astryx Button can route through next/link without
// passing the Link component as a prop across a server/client boundary.
type LinkButtonProps = Omit<ButtonProps, "as"> & { href: string };

export function LinkButton(props: LinkButtonProps): ReactNode {
  return <Button {...props} as={NextLink} />;
}
