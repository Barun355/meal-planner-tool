import * as htmlToImage from "html-to-image";
import { useCallback, useImperativeHandle, type RefObject } from "react";
import type { DietPlan } from "@/types";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Days = "1" | "2" | "3" | "4" | "5" | "6" | "7";

const Template02 = ({
  ref,
  templateRef,
  item,
  currentPage,
}: {
  ref: RefObject<unknown>;
  templateRef: RefObject<HTMLDivElement | null>;
  item: DietPlan;
  currentPage: number;
}) => {
  console.log(item);

  const weekMap: any = {
    1: "Monday",
    2: "Tuesday",
    3: "Wednesday",
    4: "Thursday",
    5: "Friday",
    6: "Saturday",
    7: "Sunday",
  };

  function dailyMealTemplate(day: string) {
    const dayHeading = `
              <div class="bg-[#f4b06c] py-10 px-6 rounded-sm">
                <span class="text-black text-3xl font-bold">${weekMap[day]}</span>
              </div>
          `;
    var dietMeal = ``;

    const meals = (item as any)[day];

    Object.keys(meals).forEach((meal) => {
      console.log(meals[meal]);
      dietMeal =
        dietMeal +
        `
                  <div class="bg-[#fae1ce] p-2 min-h-[8rem] h-[20rem] ${Number(day) > 4 ? "w-[26rem]": "w-full"} flex flex-col gap-2 justify-center items-center rounded-sm py-2">
                    <p class="w-full h-fit break-words text-center text-balance text-2xl leading-relaxed flex justify-center items-center font-bold">${meals[meal].diet}</p>
                    <p class="w-full h-fit text-center px-4 text-balance break-word wrap-anywhere hyphens-auto flex justify-center items-center text-lg text-red-600 font-bold">${meals[meal].note}</p>
                  </div>
              `;
    });

    return `
          <div
              class="*:flex *:justify-center *:items-center gap-4 *:font-semibold justify-center items-center w-fit"
              style="display: grid; grid-template-rows: 7.2rem repeat(7, 1fr); grid-template-columns: 1fr;"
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
    console.log(el);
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

  function getMeals(days: Days[]) {
    if (days.length > 7) return;
    var dietPlan = ``;
    days.map((day) => {
      dietPlan = dietPlan + dailyMealTemplate(day);
    });
    return dietPlan;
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
    downloadTemplate,
    copyTemplateAs,
  }));

  return (
    <div className="h-full w-full pt-20 px-2 gap-4">
      {currentPage === 1 && (
        <Page ref={templateRef} page={1} meals={getMeals(["1", "2"])} />
      )}
      {currentPage === 2 && (
        <Page ref={templateRef} page={2} meals={getMeals(["3", "4"])} />
      )}
      {currentPage === 3 && (
        <Page ref={templateRef} page={3} meals={getMeals(["5", "6", "7"])} />
      )}
    </div>
  );
};

const TimeOfADay = () => {
  return (
    <div className="*:flex *:justify-center *:items-center gap-4 *:font-semibold justify-center items-center grid grid-rows-[7.2rem_1fr_1fr_1fr_1fr_1fr_1fr_1fr] grid-cols-[1fr] h-full w-full">
      <div className="py-10 px-6 overflow-none h-full w-[20rem] flex justify-center items-center bg-[#fae1ce] rounded-sm">
        <img
          src="/sia-health-logo.svg"
          alt="SIA Health Logo"
          className="bg-cover"
        />
      </div>
      <div className="bg-[#f4b06c] p-4 text-center rounded-sm h-full min-w-[14rem] max-w-[20rem]">
        <span className="text-black font-bold text-4xl">Early Morning</span>
      </div>
      <div className="bg-[#f4b06c] p-4 text-center rounded-sm h-full min-w-[14rem] max-w-[20rem]">
        <span className="text-black font-bold text-4xl">Breakfast</span>
      </div>
      <div className="bg-[#f4b06c] p-4 text-center rounded-sm h-full min-w-[14rem] max-w-[20rem]">
        <span className="text-black font-bold text-4xl">Mid Meal</span>
      </div>
      <div className="bg-[#f4b06c] p-4 text-center rounded-sm h-full min-w-[14rem] max-w-[20rem]">
        <span className="text-black font-bold text-4xl">Lunch</span>
      </div>
      <div className="bg-[#f4b06c] p-4 text-center rounded-sm h-full min-w-[14rem] max-w-[20rem]">
        <span className="text-black font-bold text-4xl">Evening Snacks</span>
      </div>
      <div className="bg-[#f4b06c] p-4 text-center rounded-sm h-full min-w-[14rem] max-w-[20rem]">
        <span className="text-black font-bold text-4xl">Dinner</span>
      </div>
      <div className="bg-[#f4b06c] p-4 text-center rounded-sm h-full min-w-[14rem] max-w-[20rem]">
        <span className="text-black font-bold text-4xl">Post Dinner</span>
      </div>
    </div>
  );
};

const Page = ({
  ref,
  meals,
  page,
}: {
  ref: RefObject<HTMLDivElement | null>;
  meals: string | undefined;
  page: number;
}) => {
  const mealContainer = useCallback((node: HTMLDivElement) => {
    if (node === null || !meals) {
      return;
    }

    const fag = document.createRange().createContextualFragment(meals);
    console.log(typeof fag, fag);
    node.appendChild(fag);
  }, []);
  return (
    <div className="w-fit h-fit bg-white p-2" ref={ref}>
      <div
        className={cn(
          "gap-3 h-fit w-fit grid",
          page === 3 && "grid-cols-[20rem_26rem_26rem_26rem]",
          page < 3 && "grid-cols-[20rem_40rem_40rem]"
        )}
        ref={mealContainer}
      >
        <TimeOfADay />
      </div>
    </div>
  );
};

export default Template02;
