import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "ØRA — Different by Design",
  description: "Contemporary essentials, re-engineered through shape, proportion and construction. Discover ØRA Collection 001.",
  openGraph: { title: "ØRA — Different by Design", description: "More than a tee. A structure.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
