import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  ChevronRight,
  Flag,
  GalleryVerticalEnd,
  HomeIcon,
  Map,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useFeatureFlagStore } from "@/store/featureFlag.store";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
// import { useUserStore } from "@/store/user.store";

const navItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    role: ["client", "team", "admin"],
    icon: <HomeIcon className="h-20 w-20 font-bold text-orange-600" />,
    isActive: false,
  },
  {
    title: "Users",
    url: "/dashboard/users",
    role: ["admin"],
    icon: <User className="h-20 w-20 font-bold text-orange-600" />,
    isActive: false,
  },
  {
    title: "Meal",
    url: "/dashboard/meals",
    role: ["team"],
    icon: <Map className="h-20 w-20 font-bold text-orange-600" />,
    isActive: true,
    items: [
      {
        title: "New Meal",
        url: "/dashboard/meals/new-meals",
        role: ["team"],
      },
      {
        title: "Template",
        url: "/dashboard/meals/template",
        role: ["team"],
      }
    ],
  },
  {
    title: "Clients",
    url: "/dashboard/clients",
    role: ["team", "admin"],
    icon: <User className="h-20 w-20 font-bold text-orange-600" />,
    isActive: false,
  },
];

export function AppSidebar({
  role,
  ...props
}: { role: string } & React.ComponentProps<typeof Sidebar>) {
  const [activeLink, setActiveLink] = React.useState("/dashboard");

  const { createMealViaSheet, setFeatureFlags } = useFeatureFlagStore();

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/dashboard">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">SIA Health</span>
                  <span className="capitalize">{role}</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="mt-16 flex flex-col justify-between">
        <SidebarMenu>
          {navItems.map((item) => {
            if (!item.role.includes(role)) {
              return;
            }
            if (item.items && item.items?.length > 0) {
              return (
                <Collapsible
                  key={item.title}
                  defaultOpen={item.isActive}
                  className="group/collapsible"
                  asChild
                >
                  <SidebarMenuItem
                    key={item.title}
                    onClick={(_) => setActiveLink(item.url)}
                  >
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton
                        asChild
                        isActive={item.url === activeLink}
                        className="py-4 "
                      >
                        <div className="flex justify-start items-center h-fit w-full">
                          {item.icon}
                          <Link to={item.url}>{item.title}</Link>
                          <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        </div>
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild>
                              <Link to={subItem.url}>
                                <span>{subItem.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              );
            } else {
              return (
                <SidebarMenuItem
                  key={item.title}
                  onClick={(_) => setActiveLink(item.url)}
                >
                  <SidebarMenuButton
                    asChild
                    isActive={item.url === activeLink}
                    className="py-4 "
                  >
                    <div className="flex justify-start items-center h-full w-full">
                      {item.icon}
                      <Link to={item.url}>{item.title}</Link>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            }
          })}
        </SidebarMenu>
        <SidebarMenu className="mb-3 flex flex-col">
          <div className="flex items-center gap-3 ml-3">
            <Flag className="h-5 w-5 font-bold text-orange-600" />
            <Label htmlFor="createMealFeatureFlag" className="mr-4">
              Meal with Image
            </Label>
            <Checkbox
              id="createMealFeatureFlag"
              checked={!createMealViaSheet}
              onCheckedChange={() =>
                setFeatureFlags({
                  flag: "createMealViaSheet",
                  value: !createMealViaSheet,
                })
              }
            />
          </div>
        </SidebarMenu>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
