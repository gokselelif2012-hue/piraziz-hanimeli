import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Piraziz Hanımeli | Ev Yapımı Lezzetler", description: "El emeğiyle hazırlanan ev yapımı lezzetler." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
