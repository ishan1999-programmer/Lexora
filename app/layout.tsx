import "./globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Sidebar from "@/components/layout/Sidebar";
import { Toaster } from "@/components/ui/sonner";


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <SidebarProvider>
          <Sidebar />
          <main className="min-w-0 flex-1">
            <SidebarTrigger />
            <Toaster />
            {children}
          </main>
        </SidebarProvider>
      </body>
    </html>
  );
}
