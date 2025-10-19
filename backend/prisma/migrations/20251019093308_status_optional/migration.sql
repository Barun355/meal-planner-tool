/*
  Warnings:

  - Changed the type of `durations` on the `MealPlans` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "MealDuration" AS ENUM ('DAILY', 'WEEKLY', 'CUSTOM');

-- AlterTable
ALTER TABLE "MealPlans" ALTER COLUMN "description" DROP NOT NULL,
DROP COLUMN "durations",
ADD COLUMN     "durations" "MealDuration" NOT NULL,
ALTER COLUMN "title" DROP NOT NULL;
