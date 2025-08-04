
// app/layout.tsx

import "./globals.css";
import ClientThemeProvider from "@/components/ClientThemeProvider";
import Providers from "./providers";

export const metadata = {
  title: "Scirex Chat",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientThemeProvider>
          <Providers>{children}</Providers>
        </ClientThemeProvider>
      </body>
    </html>
  );
}
