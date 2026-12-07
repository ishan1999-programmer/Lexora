import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";

function SidebarRowSkeleton({ labelWidth }: { labelWidth: string }) {
  return (
    <SidebarMenuItem>
      <div className="my-0.5 flex h-[34px] items-center gap-2.5 rounded-md px-[10px]">
        <Skeleton className="size-4 rounded" />
        <Skeleton className={`h-3.5 ${labelWidth} rounded-sm`} />
      </div>
    </SidebarMenuItem>
  );
}

export default function SidebarSkeleton() {
  return (
    <Sidebar
      aria-label="Loading workspace navigation"
      className="border-sidebar-border bg-sidebar px-3 py-4"
    >
      <SidebarHeader className="gap-0 border-0 p-0">
        <div className="flex items-center gap-2.5 px-[9px] pb-[21px] pt-1">
          <Skeleton className="size-[25px] rounded-[7px]" />
          <Skeleton className="h-5 w-[68px] rounded-sm" />
        </div>
      </SidebarHeader>

      <SidebarContent aria-busy="true" className="mt-5 gap-0">
        <SidebarGroup className="m-0 gap-0 p-0">
          <SidebarGroupLabel className="mb-[7px] h-auto px-[10px] py-0 hover:bg-transparent">
            <Skeleton className="h-3 w-[78px] rounded-sm" />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0">
              <SidebarRowSkeleton labelWidth="w-10" />
              <SidebarRowSkeleton labelWidth="w-[76px]" />
              <SidebarRowSkeleton labelWidth="w-[88px]" />
              <SidebarRowSkeleton labelWidth="w-[52px]" />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-5 m-0 gap-0 p-0">
          <SidebarGroupLabel className="mb-[7px] h-auto px-[10px] py-0 hover:bg-transparent">
            <Skeleton className="h-3 w-[86px] rounded-sm" />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0">
              <SidebarRowSkeleton labelWidth="w-[58px]" />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="mt-auto border-t border-[#2a2a2a] px-0 pb-0 pt-[13px]">
        <div className="flex items-center gap-[9px] rounded-md px-[9px] py-[7px]">
          <Skeleton className="size-[28px] rounded-md" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-12 rounded-sm" />
            <Skeleton className="h-3 w-[58px] rounded-sm" />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
