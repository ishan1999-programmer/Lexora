import "../globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Sidebar from "@/components/layout/Sidebar";
import SidebarSkeleton from "@/components/layout/SidebarSkeleton";
import { Toaster } from "@/components/ui/sonner";
import { Suspense } from "react";
import SessionLoading from "@/components/layout/SessionLoading";
import AuthenticatedWorkspace from "./AuthenticatedWorkspace";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <Suspense fallback={<SidebarSkeleton />}>
        <Sidebar />
      </Suspense>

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
