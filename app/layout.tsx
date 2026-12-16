import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/karla";
import "@fontsource-variable/archivo";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/public-sans";
import "./globals.css";

export const metadata = { title: "Anar Kitchen", description: "Business website with a document-grounded assistant." };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
