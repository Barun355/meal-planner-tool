import { Router } from "express";
import { getDetailsFromImage, verifyMealPlanWithAI } from "../service/gemini";
import { DietPlan, RoleType } from "../types";
import { prisma } from "../db";
import { clerkClient, clerkMiddleware, getAuth } from "@clerk/express";
import { getDetailsFromSheet } from "../service/sheet";
import { authorize } from "../middleware/auth.middleware";

const router = Router();

// Create a new meal plan from Google Sheet Service. (Legacy) => This routes is used by the v0 of the meal planner tool.
router.post("/new-sheet", async (req, res) => {
  const {
    sheetId,
    range,
    clientId,
    title,
    description,
    mealTime,
    durations,
    manualCheckList,
    category,
  } = req.body;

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
        title: title || "",
        durations: durations || "",
        description: description || "",
        manualCheckList: manualCheckList || {},
        mealTime: mealTime || [],
        category: category || "general",
        status: "DRAFT",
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

// Create a new meal plan from diet images using gemini service
router.post("/new", async (req, res) => {
  const dietImages = req.files as Express.Multer.File[];
  const {
    clientId,
    title,
    description,
    mealTime,
    durations,
    manualCheckList,
    category,
  } = req.body;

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
          title: title || "",
          durations: durations || "",
          description: description || "",
          manualCheckList: manualCheckList || {},
          mealTime: mealTime || [],
          category: category || "general",
          status: "DRAFT",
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

/**
 * From here define new routes for the v1 of the tools for:
 * 1. Creating new meal plan.
 * 2. Updating the existing meal plan
 * 3. Creating new template from the existing meal plan.
 * 4. updating the status of the meal plan.
 * 5. AI integration for doing automatic checks
 * 6. Either approve or reject meal plan on the basis of final manual review from the dietations after passing all the automation checklists.
 * 7. Changing the status of the meal, manual or automation checks.
 */

router.post("/verify", async () => {
  /**
   * This route will automatically save the meal plan into the database then,
   * Verify the meal plan based on the checklist provided in the meal payload.
   *
   * Conditions:
   *
   * If client ID is provided:
   * 1. Simple save the meal with client id
   *
   * If no client ID is provided:
   * 1. Either create new table for the meal plan without client id (Archive Meal Plan or something like that) or just verify the check list using ai and then save it into existing meal plan table without client ID and show all the meal plan without client id in archive page in frontend (Not exist yet.)
   *
   * If all the checklist are passed:
   * 1. Update the database and return the updated checklist
   * 2. Change the status of the meal plan from 'draft' -> 'review'
   *
   * If all checklist failed or partial checklist failed:
   * 1. Update the database and return the updated checklist with the problem in each checklist which have error the below formate.
   * [
   *  {
   *    id: '',
   *    label: 'checklist failed',
   *    priority: '',
   *    done: false,
   *    error: 'error in user readable formate (Single Line Statement)'
   *  },
   *  {
   *    id: '',
   *    label: 'checklist failed',
   *    priority: '',
   *    done: false,
   *    error: 'error in user readable formate (Single Line Statement)'
   *  },
   * {
   *    id: '',
   *    label: 'checklist passed',
   *    priority: '',
   *    done: false,
   *    error: null
   *  },
   * ]
   * 2. Don't change the status just save the update checklist into the database.
   *
   *
   */
  try {
    const { userId } = getAuth(req);
    const { mealPlanPayload, checklist } = req.body;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!mealPlanPayload || !checklist) {
      return res.status(400).json({ error: "Missing meal plan or checklist data." });
    }

    // 1. Save the initial meal plan
    const newMealPlan = await prisma.mealPlans.create({
      data: {
        ...mealPlanPayload,
        createdBy: userId,
        status: 'DRAFT',
        manualCheckList: checklist,
      },
    });

    // 2. Verify with AI
    // TODO: Implement verifyMealPlan in /src/service/gemini folder
    const updatedChecklist = await verifyMealPlanWithAI(
      JSON.parse(newMealPlan.meals as string),
      checklist
    );

    // 3. Check results and update status
    const allPassed = updatedChecklist.every((item: any) => item.done);
    const newStatus = allPassed ? 'REVIEW' : 'DRAFT';

    const finalMealPlan = await prisma.mealPlans.update({
      where: { id: newMealPlan.id },
      data: {
        status: newStatus,
        manualCheckList: updatedChecklist,
      },
    });

    res.json({
      data: finalMealPlan,
      message: "Verification complete.",
      error: null,
    });
  } catch (error) {
    console.error("Verification failed:", error);
    res.status(500).json({
      data: null,
      message: "Server error during verification.",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

router.post("/review", async () => {
  /**
   * 1. The meal plan created in the verify stage will be reviewed by the peers(Other Dietians).
   * 2. The peer member should already have account into the tool (should check from our database)
   * 3. The input will either be success verified or rejected (with feedback)
   * 4. If verified sucess then update the status of the meal plan from review to publish so that it can be shared with the clients via downloading images and if verified failed the save the review as well in the database (Can create the new table for storing the review data like who gives the review, when it was given, and other details)
   */
  try {
    const { userId } = getAuth(req);
    const { mealId, status, feedback } = req.body; // status: 'APPROVED' | 'REJECTED'

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const mealPlan = await prisma.mealPlans.findUnique({ where: { id: mealId } });

    if (!mealPlan) {
      return res.status(404).json({ error: "Meal plan not found." });
    }
    if (mealPlan.status !== 'REVIEW') {
      return res.status(400).json({ error: "This meal plan is not ready for review." });
    }
    if (mealPlan.createdBy === userId) {
      return res.status(403).json({ error: "You cannot review your own meal plan." });
    }

    // Update meal plan status based on review
    const newStatus = status === 'APPROVED' ? 'PUBLISHED' : 'DRAFT';
    const updatedMealPlan = await prisma.mealPlans.update({
      where: { id: mealId },
      data: { status: newStatus },
    });

    // Optional: Save the review action to a separate table
    // await prisma.review.create({
    //   data: {
    //     mealPlanId: mealId,
    *     reviewerId: userId,
    *     status,
    *     feedback: feedback || null,
    //   },
    // });

    res.json({
      data: updatedMealPlan,
      message: `Meal plan has been ${status.toLowerCase()}.`,
      error: null,
    });
  } catch (error) {
    console.error("Review failed:", error);
    res.status(500).json({
      data: null,
      message: "Server error during review.",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

router.post("/meal-to-template", async () => {
  /**
   * Route for creating the meal template from the existing meal already created.
   * 1.User will select the action button "Create Template" in the meal page.
   * 2. An api request will be made to this end point with the id of the meal plan with title and description.
   * 3. Save the new template in the template database with default values and updating the title & descrpition
   * 4. Then user can update this newly create template from the existing meal plan from the template page in dashboard.
   */
  try {
    const { userId } = getAuth(req);
    const { mealId, title, description, category } = req.body;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const mealPlan = await prisma.mealPlans.findUnique({
      where: { id: mealId },
    });

    if (!mealPlan) {
      return res.status(404).json({ error: "Meal plan not found." });
    }

    const newTemplate = await prisma.mealTemplate.create({
      data: {
        name: title,
        description: description,
        category: category || mealPlan.category,
        meals: mealPlan.meals,
        mealTime: mealPlan.mealTime,
        createdBy: userId,
      },
    });

    res.status(201).json({
      data: newTemplate,
      message: "Template created successfully.",
      error: null,
    });
  } catch (error) {
    console.error("Failed to create template:", error);
    res.status(500).json({
      data: null,
      message: "Server error while creating template.",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

//  Take a reference that how it is done there (/frontend/src/store/meal-store.ts)
router.put("/:meal-id", async () => {
  /**
   * Update multiple parts of the existing meal plans execpt meals & meal time
   */
  try {
    const { mealId } = req.params;
    const { title, description, durations, manualCheckList, category, status } =
      req.body;

    const updatedMealPlan = await prisma.mealPlans.update({
      where: { id: mealId },
      data: {
        title,
        description,
        durations,
        manualCheckList,
        category,
        status,
      },
    });

    res.json({
      data: updatedMealPlan,
      message: "Meal plan details updated successfully.",
      error: null,
    });
  } catch (error) {
    console.error("Failed to update meal plan:", error);
    res.status(500).json({
      data: null,
      message: "Server error while updating meal plan.",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

router.put("/:meal-id/meal", async () => {
  /**
   * Update meals of the existing meal plans
   */
  try {
    const { mealId } = req.params;
    const { meals } = req.body;

    if (!meals) {
      return res.status(400).json({ error: "Meals data is required." });
    }

    const updatedMealPlan = await prisma.mealPlans.update({
      where: { id: mealId },
      data: {
        meals: JSON.stringify(meals),
      },
    });

    res.json({
      data: updatedMealPlan,
      message: "Meals updated successfully.",
      error: null,
    });
  } catch (error) {
    console.error("Failed to update meals:", error);
    res.status(500).json({
      data: null,
      message: "Server error while updating meals.",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

router.put("/:mealId/meal-times", async () => {
  /**
   * Update meal time of the existing meal plans
   */
  try {
    const { mealId } = req.params;
    const { mealTime } = req.body;

    if (!mealTime) {
      return res.status(400).json({ error: "Meal time data is required." });
    }

    const updatedMealPlan = await prisma.mealPlans.update({
      where: { id: mealId },
      data: {
        mealTime,
      },
    });

    res.json({
      data: updatedMealPlan,
      message: "Meal times updated successfully.",
      error: null,
    });
  } catch (error) {
    console.error("Failed to update meal times:", error);
    res.status(500).json({
      data: null,
      message: "Server error while updating meal times.",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

export default router;
