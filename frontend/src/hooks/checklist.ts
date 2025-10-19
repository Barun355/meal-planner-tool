import type { CheckListType } from "@/types/meal";

export const useCheckAllChecklistPassed = (list: CheckListType) => {
  let passed = false;

  const checkLists = list.checkLists;

  if (checkLists.length === 0) {
    return false;
  }

  for (const item of checkLists) {
    if (item.done === false) {
      passed = false;
      break;
    }
    passed = true;
  }
  return passed;
};

export const useSpecificChecListPassed = (
  list: CheckListType,
  label: string
) => {
  let passed = false;

  const checkLists = list.checkLists;

  if (checkLists.length === 0) {
    return false;
  }

  for (const item of checkLists) {
    if (
      item.label.toLowerCase().trim() === label.toLowerCase().trim() &&
      item.done === false
    ) {
      passed = false;
      break;
    } else {
      passed = true;
      break;
    }
  }
  return passed;
};
