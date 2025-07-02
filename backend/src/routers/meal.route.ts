import { Router } from "express";
import { getDetailsFromImage } from "../service/gemini";
import { DietPlan } from "../types";
import { prisma } from "../db";
import { getAuth } from "@clerk/express";

const router = Router();

router.post("/new", async (req, res) => {
  const dietImages = req.files as Express.Multer.File[];
  const { clientId } = req.body;

  console.log(dietImages, clientId);

  if (!dietImages || dietImages.length === 0) {
    res.status(400).json({
      data: null,
      message: "No files uploaded.",
      error: "Please upload the images to extract the data from.",
    });
    return;
  }

  const config = dietImages.map((image: any) => ({
    imagePath: image.path,
    mimeType: image.mimetype,
  }));

  try {
    const response: DietPlan | null = await getDetailsFromImage(config);

    if (!response) {
      res
        .json({
          data: null,
          error: "Gemini response not working",
          message: "Gemini not working.",
        })
        .status(500);
      return;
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

router.post("/history/:clientId", async (req, res) => {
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
    const mealHistory = await prisma.mealPlans.findMany({
      where: {
        clientId,
        createdBy: userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    console.log("Meal History 02: ", (mealHistory[0].meals as any)["1"]);
    // console.log('Meal History 02: ', (mealHistory[1].meals as any)["1"])
    if (mealHistory.length === 0) {
      res.status(404).json({
        data: null,
        message: "No meal history found for this client",
        error: "No meal history found",
      });
      return;
    }

    res.json({
      data: mealHistory,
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
});

export default router;
