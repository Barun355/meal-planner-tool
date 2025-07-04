import axios from "axios"
import { BACKEND_BASE_ROUTE, FEATURE_FLAG } from "./constant"


export const isCreateMealViaEnabled = async (token: any) => {
  try {
    const createMealViaSheet: any = await axios.get(`${BACKEND_BASE_ROUTE}/${FEATURE_FLAG}/create-meal-via-sheet`, {
      headers: {
        authorization: `Bearer ${token}`
      }
    })

    console.log("createMealViaSheet", createMealViaSheet)
    return createMealViaSheet.data.data?.active
  } catch (error) {
    console.error("Error fetching feature flag:", error)
    return false
  }
}