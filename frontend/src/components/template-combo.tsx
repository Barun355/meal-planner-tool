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
import type { MealTemplateType } from "@/types/meal";

export function TemplateComboBox({
  defaultTemplateId,
  templateList,
  onChangeMealTemplate,
}: {
  defaultTemplateId: string;
  templateList: MealTemplateType[];
  onChangeMealTemplate: (templateId: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(defaultTemplateId || "all");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {value === "all" && "All Templates"}
          {value
            ? templateList.find((template) => template.id === value)?.name
            : "Select template..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder="Search template..." className="h-9" />
          <CommandList>
            <CommandEmpty className="p-1">
              <Button className="w-full" variant="secondary">
                Add template
              </Button>
            </CommandEmpty>
            <CommandGroup>
              <CommandItem
                key="all"
                value="all"
                onSelect={() => {
                  setValue("all");
                  onChangeMealTemplate("all")
                  setOpen(false);
                }}
              >
                All Templates
              </CommandItem>
              {templateList.map((template) => (
                <CommandItem
                  key={template.id}
                  value={template.id}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : template.id);
                    setOpen(false);
                    onChangeMealTemplate(template.id)
                  }}
                >
                  {template.name}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === template.name ? "opacity-100" : "opacity-0"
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
