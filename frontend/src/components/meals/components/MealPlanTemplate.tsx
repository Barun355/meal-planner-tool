import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DietPlan } from "@/types";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";
import { templateList } from "@/lib/constant";
import Template01 from "@/templates/Template01";
import Template02 from "@/templates/Template02";

export default function MealPlanTemplate({
  clientName,
  item,
  onClose,
  close = false,
}: {
  clientName?: string;
  item: DietPlan;
  close?: boolean;
  onClose?: () => void;
}) {
  const templateContainerRef = useRef<HTMLDivElement>(null);
  const [currentTemplate, setCurrentTemplate] = useState<
    "Template 01" | "Template 02"
  >("Template 01");
  const [currentPage, setCurrentPage] = useState(1)
  const template01Ref = useRef(null);
  const template02Ref = useRef(null);

  async function handleDownload(
    fileName: string,
    filetype: "png" | "jpeg" | "jpg"
  ) {
    if (currentTemplate === "Template 01") {
      await (template01Ref.current as any).downloadTemplate(fileName, filetype);
    } else if (currentTemplate === "Template 02") {
      await (template02Ref.current as any).downloadTemplate(fileName, filetype);
    }
    console.log(template02Ref.current, template01Ref.current)
  }

  async function handleOnCopy(fileType: "png" | "jpeg" | "jpg") {
    if (currentTemplate === "Template 01") {
      await (template01Ref.current as any).copyTemplateAs(fileType);
    } else if (currentTemplate === "Template 02") {
      await (template02Ref.current as any).copyTemplateAs(fileType);
    }
  }

  return (
    <div className="fixed top-0 left-0 h-svh w-full z-50 overflow-auto bg-white">
      <div className="h-fit w-full md:w-fit py-4 md:py-2 px-4 rounded-none md:rounded-md border-2 bg-background text-foreground fixed top-0 right-0 md:top-4 md:right-6 flex items-center justify-end gap-1">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              className="flex justify-end items-center"
              variant={"outline"}
            >
              {currentTemplate}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-32" align="start">
            {templateList.map((template) => (
              <DropdownMenuItem
                onClick={() => {
                  setCurrentTemplate(template.label as any);
                  console.log(currentTemplate);
                }}
                key={template.key}
              >
                {template.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {currentTemplate === "Template 02" && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                className="flex justify-end items-center"
                variant={"outline"}
              >
                Page {currentPage}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-32" align="start">
              {[1, 2, 3].map((page) => (
                <DropdownMenuItem
                  onClick={() => {
                    setCurrentPage(page as any);
                    console.log(currentPage);
                  }}
                  key={page}
                >
                  Page {page}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              className="flex justify-end items-center"
              variant={"outline"}
            >
              Download
              <Download />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-40" align="start">
            {["jpg", "png"].map((type) => (
              <DropdownMenuItem
                onClick={() =>
                  handleDownload(
                    `${new Date().toTimeString()}${
                      clientName ? "-" + clientName : ""
                    }-meal-plan.${type}`,
                    type as any
                  )
                }
              >
                Download as {type}
                <DropdownMenuShortcut>
                  {" "}
                  <Download />
                </DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
            {["jpg", "png"].map((type) => (
                <DropdownMenuItem
                  onClick={async () => handleOnCopy(type as any)}
                >
                  Copy as
                  <DropdownMenuShortcut>{type}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {close && (
          <div
            className="p-1 border rounded-full h-fit w-fit cursor-pointer"
            onClick={onClose}
          >
            <X />
          </div>
        )}
      </div>
      {currentTemplate === "Template 01" ? (
        <Template01
          ref={template01Ref}
          item={item}
          templateRef={templateContainerRef}
        />
      ) : (
        <Template02
          item={item}
          currentPage={currentPage}
          ref={template02Ref}
          templateRef={templateContainerRef}
        />
      )}
    </div>
  );
}
