import type { MealStatusType } from "@/types/meal";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getStatusColor(status: MealStatusType) {
  switch (status) {
    case "draft":
      return "text-amber-600 bg-amber-50";
    case "published":
      return "text-blue-600 bg-blue-50";
    case "unpublished":
      return "text-purple-600 bg-purple-50";
    default:
      return "bg-gray-50 text-gray-600";
  }
}

export const getTimeColor = (time: string) => {
  const hour = parseInt(time.split(":")[0]);
  if (hour < 12) return "text-amber-600 bg-amber-50";
  if (hour < 17) return "text-blue-600 bg-blue-50";
  return "text-purple-600 bg-purple-50";
};

export const replaceSymbol = (
  text: string,
  type: "lower" | "upper" | "capitalize" = "capitalize",
  firstChar: string = "-",
  secondChar: string = " "
) => {
  let baseText = text.split(firstChar).join(secondChar);

  switch (type) {
    case "lower":
      baseText = baseText.toLowerCase();
      break;
    case "upper":
      baseText = baseText.toUpperCase();
      break;
    case "capitalize":
      baseText = baseText
        .split(secondChar)
        .map(
          (word) =>
            `${word.charAt(0).toUpperCase() + word.slice(1, word.length).toLowerCase()}`
        )
        .join(secondChar);
      break;
    default:
      return baseText;
  }

  return baseText;
};
