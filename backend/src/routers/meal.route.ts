import { Router } from "express";
import { getDetailsFromImage } from "../service/gemini";
import { DietPlan, RoleType } from "../types";
import { prisma } from "../db";
import { clerkClient, clerkMiddleware, getAuth } from "@clerk/express";
import { getDetailsFromSheet } from "../service/sheet";
import { authorize } from "../middleware/auth.middleware";

const router = Router();

router.post("/new-sheet", async (req, res) => {
  const { sheetId, range, clientId } = req.body;

  if (!sheetId && !range) {
    throw new Error("Sheet ID and range are required.");
  }

  const meals = await getDetailsFromSheet(sheetId, range);
  if (!meals) {
    throw new Error("No meals found in the sheet.");
  }
  console.log(meals);

  if (clientId) {
    const { userId } = getAuth(req);
    const mealPlan = await prisma.mealPlans.create({
      data: {
        createdBy: userId as any,
        clientId,
        meals: JSON.stringify(meals),
      },
    });

    console.log(mealPlan);

    if (mealPlan.id) {
      res
        .json({
          data: mealPlan.meals,
          error: null,
          message: "Meal created successfully",
        })
        .status(200);
      return;
    }
  }

  res
    .json({
      data: JSON.stringify(meals),
      error: null,
      message: "Meal created successfully",
    })
    .status(200);
  return;
});

router.post("/new", async (req, res) => {
  const dietImages = req.files as Express.Multer.File[];
  const { clientId } = req.body;

  console.log(dietImages, clientId);

  if (!dietImages || dietImages.length === 0) {
    throw new Error("No images provided.");
  }

  const config = dietImages.map((image: any) => ({
    imagePath: image.path,
    mimeType: image.mimetype,
  }));

  try {
    const response: DietPlan | null = await getDetailsFromImage(config);

    if (!response) {
      throw new Error("No data found in the images.");
    }

    console.log("Gemini Response: ", response);

    if (clientId) {
      const { userId } = getAuth(req);
      const mealPlan = await prisma.mealPlans.create({
        data: {
          createdBy: userId as any,
          clientId,
          meals: JSON.stringify(response),
        },
      });

      console.log(mealPlan);

      if (mealPlan.id) {
        res
          .json({
            data: mealPlan.meals,
            error: null,
            message: "Meal created successfully",
          })
          .status(200);
        return;
      }
    }

    res
      .json({
        data: JSON.stringify(response),
        error: null,
        message: "Meal created successfully",
      })
      .status(200);
    return;
  } catch (error: any) {
    console.log(error);
    res
      .json({
        data: null,
        message: "Server error",
        error: error instanceof Error ? error.message : "Server error",
      })
      .status(500);
    return;
  }
});

router.post(
  "/history/:clientId",
  clerkMiddleware(),
  authorize(["admin", "team"]),
  async (req, res) => {
    const { clientId } = req.params;
    const { userId } = getAuth(req);

    if (!clientId) {
      res.status(400).json({
        data: null,
        message: "Client ID is required",
        error: "Please provide a valid client ID.",
      });
      return;
    }

    if (!userId) {
      res.status(401).json({
        data: null,
        message: "Unauthorized",
        error: "You are not authorized to access this resource.",
      });
      return;
    }

    try {
      const { publicMetadata } = await clerkClient.users.getUser(userId);
      const role = publicMetadata?.role as RoleType;
      const mealHistory = await prisma.mealPlans.findMany({
        where: {
          clientId,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      const filterMealHistory =
        role === "admin"
          ? mealHistory
          : mealHistory.filter((meal) => meal.createdBy === userId);

      console.log(filterMealHistory);

      if (filterMealHistory.length === 0) {
        res.status(201).json({
          data: null,
          message: "No meal history found for this client",
          error: "No meal history found",
        });
        return;
      }

      res.json({
        data: filterMealHistory,
        message: "History retrieved",
        error: null,
      });
      return;
    } catch (error) {
      console.log(error);
      res.status(500).json({
        data: null,
        message: "Server error",
        error: error instanceof Error ? error.message : "Server error",
      });
    }
  }
);

export default router;
