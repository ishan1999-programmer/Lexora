import "./globals.css";

import { Toaster } from "@/components/ui/sonner";
import ThemeProvider from "@/components/common/ThemeProvider";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Toaster />
          <main className="min-w-0 flex-1">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
