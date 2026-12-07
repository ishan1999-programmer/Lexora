import "./globals.css";

import { Toaster } from "@/components/ui/sonner";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <Toaster />
        <main className="min-w-0 flex-1">{children}</main>
      </body>
    </html>
  );
}
