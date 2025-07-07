import * as htmlToImage from "html-to-image";
import type { DietPlan } from "@/types";
import { useCallback, useImperativeHandle, type RefObject } from "react";
import { toast } from "sonner";

const Template01 = ({
  ref,
  templateRef,
  item,
}: {
  ref: RefObject<unknown>;
  templateRef: RefObject<HTMLDivElement | null>;
  item: DietPlan;
}) => {
  const weekMap: any = {
    1: "Monday",
    2: "Tuesday",
    3: "Wednesday",
    4: "Thursday",
    5: "Friday",
    6: "Saturday",
    7: "Sunday",
  };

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
      templateRef.current = node;
    },
    [item]
  );
  console.log(item)

  function dailyMealTemplate(day: string) {
    const dayHeading = `
              <div class="bg-orange-600 py-4 px-6 h-full w-full">
                <span class="text-orange-50 font-bold text-4xl">${weekMap[day]}</span>
              </div>
          `;
    var dietMeal = ``;

    const meals = (item as any)[day];

    Object.keys(meals).forEach((meal) => {
      dietMeal =
        dietMeal +
        `
                  <div class="bg-white p-2 min-h-[18rem] w-[22rem]">
                    <span class="w-full h-full break-words text-center text-balance leading-relaxed flex justify-center items-center text-2xl font-bol">${meals[meal].diet}</span>
                  </div>
              `;
    });

    return `
          <div
              class="*:rounded-md *:flex *:justify-center *:items-center gap-3 *:font-semibold justify-center items-center w-fit"
              style="display: grid; grid-template-rows: 7.2rem repeat(7, 1.5fr); grid-template-columns: 1fr;"
          >
              ${dayHeading}
              ${dietMeal}
          </div>
        `;
  }

  async function copyTemplateAs(filetype: "png" | "jpeg" | "jpg") {
    if (!filetype) {
      toast.info(" Filetype is required.");
      return;
    }

    if (!["png", "jpg", "jpeg"].includes(filetype)) {
      toast.info("Imag type not supported");
      return;
    }
    const el = templateRef.current!;
    try {
      const image = await htmlToImage.toBlob(el, {
        width: el.scrollWidth,
        height: el.scrollHeight,
        quality: 1,
        pixelRatio: 2,
        type: `image/${filetype}`,
      });

      if (!image) {
        toast.error("Some problem in copying image.");
        return;
      }
      const clipBoardItem = new ClipboardItem({
        [image.type]: image,
      });
      await navigator.clipboard.write([clipBoardItem]);
      toast.success(`Plan copy as ${filetype}`);
    } catch (error) {
      toast.error("Image copy issue.", {
        description:
          "There is some problem in copying image. Please try again.",
      });
    }
  }

  async function downloadTemplate(
    fileName: string,
    filetype: "png" | "jpeg" | "jpg"
  ) {
    if (!fileName && !filetype) {
      toast.info("Filename & Filetype is required.");
      return;
    }

    const el = templateRef.current!;

    console.log(el);
    var image;

    switch (filetype) {
      case "png":
        image = await htmlToImage.toPng(el, {
          width: el.scrollWidth,
          height: el.scrollHeight,
          quality: 1,
          pixelRatio: 2,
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

  useImperativeHandle(ref, () => ({
    copyTemplateAs,
    downloadTemplate,
  }));

  return (
    <div
      className="bg-[#FAE1CE] gap-3 p-4 overflow-auto w-full h-full mt-[5rem]"
      id="diet-container"
      ref={dietContainer}
      style={{
        display: "grid",
        gridTemplateColumns: "18rem repeat(7, 1fr)",
      }}
    >
      <div
        className="*:rounded-md *:flex *:justify-center *:items-center gap-3 *:font-semibold justify-center items-center"
        style={{
          display: "grid",
          gridTemplateRows: "7.2rem repeat(7, 1.5fr)",
          gridTemplateColumns: "1fr"
        }}
        id="diet-heading"
      >
        <div className="py-4 px-6 h-full min-w-[16rem] w-full bg-white">
          <img
            src="/sia-health-logo.svg"
            alt="SIA Health Logo"
            className="rounded-md bg-cover w-full"
          />
        </div>
        <div className="bg-orange-300 p-8 text-xl text-center h-full min-w-[16rem] w-[18rem]">
          <span className="text-orange-900 font-extrabold text-5xl">
            Early Morning
          </span>
        </div>
        <div className="bg-orange-300 p-8 text-xl text-center h-full min-w-[16rem] w-[18rem]">
          <span className="text-orange-900 font-extrabold text-5xl">Breakfast</span>
        </div>
        <div className="bg-orange-300 p-8 text-xl text-center h-full min-w-[16rem] w-[18rem]">
          <span className="text-orange-900 font-extrabold text-5xl">Mid Meal</span>
        </div>
        <div className="bg-orange-300 p-8 text-xl text-center h-full min-w-[16rem] w-[18rem]">
          <span className="text-orange-900 font-extrabold text-5xl">Lunch</span>
        </div>
        <div className="bg-orange-300 p-8 text-xl text-center h-full min-w-[16rem] w-[18rem]">
          <span className="text-orange-900 font-extrabold text-5xl">
            Evening Snacks
          </span>
        </div>
        <div className="bg-orange-300 p-8 text-xl text-center h-full min-w-[16rem] w-[18rem]">
          <span className="text-orange-900 font-extrabold text-5xl">Dinner</span>
        </div>
        <div className="bg-orange-300 p-8 text-xl text-center h-full min-w-[16rem] w-[18rem]">
          <span className="text-orange-900 font-extrabold text-5xl">
            Post Dinner
          </span>
        </div>
      </div>
    </div>
  );
};

export default Template01;
