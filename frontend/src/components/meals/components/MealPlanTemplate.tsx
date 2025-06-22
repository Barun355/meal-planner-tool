import * as htmlToImage from "html-to-image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DietPlan } from "@/types";
import { useCallback, useRef } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";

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
  const dietContainerRef = useRef<HTMLDivElement>(null);
  const dietContainer = useCallback(
    (node: HTMLDivElement) => {
      if (node === null) {
        return;
      }

      if (item === null) return;

      var dietWeeklyPlan = ``;
      Object.keys(item)?.forEach((day) => {
        dietWeeklyPlan = dietWeeklyPlan + dailyMealTemplate(day);
      });

      const fag = document
        .createRange()
        .createContextualFragment(dietWeeklyPlan);
      console.log(typeof fag, fag);
      node.appendChild(fag);
      dietContainerRef.current = node;
    },
    [item]
  );

  const weekMap: any = {
    1: "Monday",
    2: "Tuesday",
    3: "Wednesday",
    4: "Thursday",
    5: "Friday",
    6: "Saturday",
    7: "Sunday",
  };

  async function downloadMealPlan(
    el: HTMLDivElement,
    fileName: string,
    filetype: "png" | "jpeg" | "jpg"
  ) {
    if (!el) {
      toast.info("Wait for Meal plan to render");
      return;
    }
    if (!fileName && !filetype) {
      toast.info("Filename & Filetype is required.");
      return;
    }

    console.log(el);
    var image;

    switch (filetype) {
      case "png":
        image = await htmlToImage.toPng(el, {
          width: el.scrollWidth,
          height: el.scrollHeight,
          quality: 1,
        });
        break;
      case "jpeg":
        image = await htmlToImage.toJpeg(el, {
          width: el.scrollWidth,
          height: el.scrollHeight,
          quality: 1,
        });
        break;
      case "jpg":
        image = await htmlToImage.toJpeg(el, {
          width: el.scrollWidth,
          height: el.scrollHeight,
          quality: 1,
        });
        break;
      default:
        toast.info("Imag type not supported");
        return;
    }

    const downloadLink = window.document.createElement("a");
    downloadLink.href = image;
    downloadLink.download = fileName;
    downloadLink.style = "display: none;";

    console.log(downloadLink);

    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    downloadLink.remove();
  }

  async function copyAs(el: HTMLDivElement, filetype: "png" | "jpeg" | "jpg") {
    if (!el) {
      toast.info("Wait for Meal plan to render");
      return;
    }
    if (!filetype) {
      toast.info("Filename & Filetype is required.");
      return;
    }

    console.log(el);
    if (!["png", "jpg", "jpeg"].includes(filetype)) {
      toast.info("Imag type not supported");
      return;
    }
    try {
      const image = await htmlToImage.toBlob(el, {
        width: el.scrollWidth,
        height: el.scrollHeight,
        quality: 1,
        type: `image/${filetype}`,
      });
  
      if (!image) {
        toast.error("Some problem in copying image.")
        return;
      }
      const clipBoardItem = new ClipboardItem({
        [image.type]: image
      })
      await navigator.clipboard.write([clipBoardItem])
      toast.success(`Plan copy as ${filetype}`);
    } catch (error) {
      toast.error("Image copy issue.", {
        description: "There is some problem in copying image. Please try again."
      })
    }
  }

  function dailyMealTemplate(day: string) {
    const dayHeading = `
              <div class="bg-orange-600 py-4 px-6">
                <span class="text-orange-50 font-bold">${weekMap[day]}</span>
              </div>
          `;
    var dietMeal = ``;

    const meals = (item as any)[day];

    Object.keys(meals).forEach((meal) => {
      dietMeal =
        dietMeal +
        `
                  <div class="bg-white p-2 min-h-[15rem] w-[14rem]">
                    <span class="w-full h-full break-all text-center text-balance hyphens-manual flex justify-center items-center">${meals[meal].diet}</span>
                  </div>
              `;
    });

    return `
          <div
              class="*:rounded-md *:flex *:justify-center *:items-center gap-4 *:font-semibold justify-center items-center w-fit"
              style="display: grid; grid-template-rows: 3rem, repeat(7, 1.5fr); grid-template-columns: 1fr;"
          >
              ${dayHeading}
              ${dietMeal}
          </div>
        `;
  }

  return (
    <div className="fixed top-0 left-0 h-svh w-full z-50 overflow-auto">
      <div className="h-fit w-fit py-2 px-4 rounded-md border-2 bg-background text-foreground fixed top-4 right-4 flex items-center gap-2">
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
                  downloadMealPlan(
                    dietContainerRef?.current!,
                    `${new Date().toTimeString()}-${clientName}-meal-plan.${type}`,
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
                onClick={async () =>
                  copyAs(dietContainerRef.current!, type as any)
                }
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
      <div
        className="bg-[#FAE1CE] gap-6 p-4 overflow-auto w-full h-full"
        id="diet-container"
        ref={dietContainer}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
        }}
      >
        <div
          className="*:rounded-md *:flex *:justify-center *:items-center gap-4 *:font-semibold justify-center items-center grid grid-rows-[3rem_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr_1.5fr] grid-cols-[1fr]"
          id="diet-heading"
        >
          <div className="py-4 px-2 h-8 overflow-none w-48 flex justify-center items-center">
            <img
              src="/sia-health-logo.avif"
              alt="SIA Health Logo"
              className="rounded-md bg-cover w-full"
            />
          </div>
          <div className="bg-orange-300 p-8 text-xl text-center h-full w-full">
            <span className="text-orange-900 font-bold text-2xl">
              Early Morning
            </span>
          </div>
          <div className="bg-orange-300 p-8 text-xl text-center h-full w-full">
            <span className="text-orange-900 font-bold text-2xl">
              Breakfast
            </span>
          </div>
          <div className="bg-orange-300 p-8 text-xl text-center h-full w-full">
            <span className="text-orange-900 font-bold text-2xl">Mid Meal</span>
          </div>
          <div className="bg-orange-300 p-8 text-xl text-center h-full w-full">
            <span className="text-orange-900 font-bold text-2xl">Lunch</span>
          </div>
          <div className="bg-orange-300 p-8 text-xl text-center h-full w-full">
            <span className="text-orange-900 font-bold text-2xl">
              Evening Snacks
            </span>
          </div>
          <div className="bg-orange-300 p-8 text-xl text-center h-full w-full">
            <span className="text-orange-900 font-bold text-2xl">Dinner</span>
          </div>
          <div className="bg-orange-300 p-8 text-xl text-center h-full w-full">
            <span className="text-orange-900 font-bold text-2xl">
              Post Dinner
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
