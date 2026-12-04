import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Order confirmation",
  robots: { index: false, follow: false },
};

export default function PrivateShoppingLayout({ children }: { children: ReactNode }) {
  return children;
}
