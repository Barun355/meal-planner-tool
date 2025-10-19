import { Search } from "lucide-react";

import { Label } from "@/components/ui/label";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarInput,
} from "@/components/ui/sidebar";

export function SearchForm({
  label = "Search",
  htmlFor = "search",
  placeHolder = "Search",
  ...props
}: React.ComponentProps<"form"> & { label?: string; htmlFor?: string; placeHolder?: string }) {
  return (
    <form {...props}>
      <SidebarGroup className="py-0">
        <SidebarGroupContent className="relative">
          <Label htmlFor={htmlFor} className="sr-only">
            {label}
          </Label>
          <SidebarInput
            id={htmlFor}
            placeholder={placeHolder}
            className="pl-8"
          />
          <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  );
}
