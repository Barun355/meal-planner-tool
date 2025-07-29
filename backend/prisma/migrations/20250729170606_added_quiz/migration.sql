-- CreateTable
CREATE TABLE "Quiz" (
    "id" TEXT NOT NULL,
    "userDetails" JSONB NOT NULL,
    "userAnswers" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "Quiz_pkey" PRIMARY KEY ("id")
);
