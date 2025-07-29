import { Router } from "express";
import { prisma } from "../db";

const router = Router();

router.post("/", async (req, res) => {
  const { userAnswers, userDetails } = typeof req.body === "string" ? JSON.parse(req.body) : req.body;

  if (!userAnswers && !userDetails) {
    res.status(400).json({
      error: "Quiz data is required",
      message: "Please provide the quiz data to save.",
    });
    return;
  }

  console.log({userAnswers, userDetails});

  try {
    const savedQuiz = await prisma.quiz.create({
      data: {
        userAnswers: userAnswers,
        userDetails: userDetails,
      },
    });

    console.log("savedQuiz", savedQuiz);

    res.status(201).json({
      data: savedQuiz,
      error: null,
      message: "Quiz saved successfully",
    });
    return;
  } catch (error) {
    res.status(500).json({
      data: null,
      error: error instanceof Error ? error.message : "Server error",
      message: "Error saving quiz",
    });
    return;
  }
});

export default router;