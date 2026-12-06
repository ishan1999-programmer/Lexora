import "../globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Sidebar from "@/components/layout/Sidebar";
import { Toaster } from "@/components/ui/sonner";
import { Suspense } from "react";
import SessionLoading from "@/components/layout/SessionLoading";
import AuthenticatedWorkspace from "./AuthenticatedWorkspace";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <Sidebar />
      <Toaster />
      <main className="min-w-0 flex-1">
        <SidebarTrigger />
        <Suspense fallback={<SessionLoading />}>
          <AuthenticatedWorkspace>{children}</AuthenticatedWorkspace>
        </Suspense>
      </main>
    </SidebarProvider>
  );
}
