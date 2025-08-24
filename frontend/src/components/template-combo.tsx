"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function TemplateComboBox() {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")
  
  const templateList = [
    {
        id: "id-1",
        name: "Tempate 01",
    },
    {
        id: "id-2",
        name: "Tempate 02",
    },
    {
        id: "id-3",
        name: "Tempate 03",
    },
    {
        id: "id-4",
        name: "Tempate 04",
    },
    {
        id: "id-5",
        name: "Tempate 05",
    },
  ]

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {value
            ? templateList.find((template) => template.name === value)?.name
            : "Select template..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder="Search template..." className="h-9" />
          <CommandList>
            <CommandEmpty className="p-1">
              <Button className="w-full" variant="secondary">Add template</Button>
            </CommandEmpty>
            <CommandGroup>
              {templateList.map((template) => (
                <CommandItem
                  key={template.id}
                  value={template.name}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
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
  )
}
