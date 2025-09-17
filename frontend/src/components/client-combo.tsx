"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useUserStore } from "@/store/user.store";

export function ClientComboBox({ defaultClient, onChangeClient }: { defaultClient?: string; onChangeClient: (clientId: string) => void }) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(defaultClient || "");

  const { clientList } = useUserStore();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full flex justify-between"
        >
          <span className="flex-1 text-start capitalize">
            {value === "none" && "No client selected"}
            {value
              ? clientList.find((client) => client.userName === value)?.userName.split("_").join(" ")
              : "Select client..."}
          </span>
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder="Search client..." className="h-9" />
          <CommandList>
            <CommandEmpty className="p-1">
              <Button className="w-full" variant="secondary">
                Add Client
              </Button>
            </CommandEmpty>
            <CommandGroup>
              <CommandItem
                value="none"
                key="none"
                onSelect={() => {
                  setValue("none");
                  setOpen(false);
                  onChangeClient("none");
                }}
              >
                None
              </CommandItem>
              {clientList.map((client) => (
                <CommandItem
                  key={client.id}
                  value={client.userName}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue);
                    setOpen(false);
                    onChangeClient(currentValue)
                  }}
                >
                  {client.userName}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === client.userName ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
