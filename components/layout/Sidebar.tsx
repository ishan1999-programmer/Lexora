"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  Home,
  Leaf,
  Plus,
  FileText,
  History,
  Settings,
  LogOut,
} from "lucide-react";

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await authClient.signOut();
    router.push("/signin");
    router.refresh();
  }

  return (
    <Sidebar className="border-sidebar-border bg-sidebar px-3 py-4">
      <SidebarHeader className="gap-0 border-0 p-0">
        <div className="flex items-center gap-2.5 px-[9px] pb-[21px] pt-1">
          <span className="grid size-[25px] place-items-center rounded-[7px] bg-primary text-[17px] font-extrabold text-primary-foreground">
            <Leaf size={14} strokeWidth={2.5} />
          </span>
          <p className="font-heading text-lg font-bold tracking-[-0.4px] text-sidebar-foreground">
            Lexora
          </p>
        </div>
        {/* <button className="mx-[5px] mb-5 flex items-center gap-2 rounded-[7px] border border-sidebar-border px-[10px] py-[9px] text-sm text-[#c8c6c1] transition-colors hover:bg-[#202020]">
          <span className="grid size-[23px] place-items-center rounded-md bg-[#626a43] text-[12px] font-bold text-[#f2f3df]">
            L
          </span>
          <span className="min-w-0 flex-1 truncate text-left">Personal workspace</span>
          <Plus size={13} className="text-[#77756f]" />
        </button> */}
      </SidebarHeader>
      <SidebarContent className="mt-5 gap-0">
        <SidebarGroup className="m-0 gap-0 p-0">
          <SidebarGroupLabel className="mb-[7px] h-auto px-[10px] py-0 text-[12px] font-medium uppercase tracking-[1px] text-[#696864] hover:bg-transparent">
            Workspace
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <Link href="/">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-[#e0e4c8] data-active:bg-[#2b2e22] data-active:text-[#e0e4c8]"
                  >
                    <Home className="size-4 text-primary" />
                    <span>Home</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
            <Link href="/write">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/write"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-[#e0e4c8] data-active:bg-[#2b2e22] data-active:text-[#e0e4c8]"
                  >
                    <Plus className="size-4 text-primary" />
                    <span>New writing</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
            <Link href="/documents">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/documents"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-[#e0e4c8] data-active:bg-[#2b2e22] data-active:text-[#e0e4c8]"
                  >
                    <FileText className="size-4 text-primary" />
                    <span>My documents</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
            <Link href="/history">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/history"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-[#e0e4c8] data-active:bg-[#2b2e22] data-active:text-[#e0e4c8]"
                  >
                    <History className="size-4 text-primary" />
                    <span>History</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="m-0 gap-0 p-0 mt-5">
          <SidebarGroupLabel className="mb-[7px] h-auto px-[10px] py-0 text-[12px] font-medium uppercase tracking-[1px] text-[#696864] hover:bg-transparent">
            Preferences
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <Link href="/settings">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/settings"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-[#e0e4c8] data-active:bg-[#2b2e22] data-active:text-[#e0e4c8]"
                  >
                    <Settings className="size-4 text-primary" />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="mt-auto border-t border-[#2a2a2a] px-0 pb-0 pt-[13px]">
        <div className="group/account relative">
          <button
            type="button"
            aria-label="Open account menu"
            className="flex w-full items-center gap-[9px] rounded-md px-[9px] py-[7px] text-left transition-colors hover:bg-[#242424]"
          >
            <span className="grid size-[28px] place-items-center rounded-md bg-[#35372c] text-[12px] font-semibold text-[#e0e4c8]">
              IS
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-[#d4d2cd]">
                Ishan
              </span>
              <span className="block text-[12px] text-[#6c6b68]">
                Free plan
              </span>
            </span>
          </button>
          <div className="invisible absolute bottom-full left-0 z-20 mb-2 w-full translate-y-1 rounded-lg border border-[#303030] bg-[#202020] p-1 opacity-0 shadow-[0_12px_32px_#0008] transition-all group-focus-within/account:visible group-focus-within/account:translate-y-0 group-focus-within/account:opacity-100 group-hover/account:visible group-hover/account:translate-y-0 group-hover/account:opacity-100">
            <button
              type="button"
              className="flex h-9 w-full items-center gap-2 rounded-md px-2.5 text-[15px] text-[#a6a49f] transition-colors hover:bg-[#2a2a2a] hover:text-[#e3e1dc]"
              onClick={handleLogout}
            >
              <LogOut size={15} />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
