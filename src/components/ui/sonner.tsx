"use client";

import * as React from "react";

export function Toaster(props: React.PropsWithChildren<{ position?: string; richColors?: boolean }>) {
  return <>{props.children}</>;
}

export const toast = () => {};
