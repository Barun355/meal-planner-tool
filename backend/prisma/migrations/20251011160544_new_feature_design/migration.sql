/*
  Warnings:

  - Added the required column `category` to the `MealPlans` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `MealPlans` table without a default value. This is not possible if the table is not empty.
  - Added the required column `durations` to the `MealPlans` table without a default value. This is not possible if the table is not empty.
  - Added the required column `manualCheckList` to the `MealPlans` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mealTime` to the `MealPlans` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `MealPlans` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `MealPlans` table without a default value. This is not possible if the table is not empty.
  - Made the column `updatedAt` on table `MealPlans` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "MealStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'UNPUBLISHED');

-- AlterTable
ALTER TABLE "MealPlans" ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "delete" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "durations" JSONB NOT NULL,
ADD COLUMN     "manualCheckList" JSONB NOT NULL,
ADD COLUMN     "mealTime" JSONB NOT NULL,
ADD COLUMN     "shareable" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "status" "MealStatus" NOT NULL,
ADD COLUMN     "templateId" TEXT,
ADD COLUMN     "title" TEXT NOT NULL,
ALTER COLUMN "updatedAt" SET NOT NULL;

-- CreateTable
CREATE TABLE "MealTemplate" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "targetAudience" TEXT NOT NULL,
    "dietaryRestrictionCompatibility" TEXT NOT NULL,
    "remarks" TEXT NOT NULL,
    "standardPortionSize" TEXT NOT NULL,
    "commonInstruction" TEXT NOT NULL,
    "durations" JSONB NOT NULL,
    "meals" JSONB NOT NULL,
    "mealTimes" JSONB NOT NULL,
    "usedCount" BIGINT NOT NULL,
    "delete" BOOLEAN NOT NULL DEFAULT false,
    "createdBy" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MealTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MealTemplate_name_key" ON "MealTemplate"("name");

-- AddForeignKey
ALTER TABLE "MealTemplate" ADD CONSTRAINT "MealTemplate_createdBy_fkey" FOREIGN KEY ("createdBy") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
