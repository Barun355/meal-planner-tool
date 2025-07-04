/*
  Warnings:

  - You are about to drop the `_FeatureFlagUsers` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_FeatureFlagUsers" DROP CONSTRAINT "_FeatureFlagUsers_A_fkey";

-- DropForeignKey
ALTER TABLE "_FeatureFlagUsers" DROP CONSTRAINT "_FeatureFlagUsers_B_fkey";

-- AlterTable
ALTER TABLE "FeatureFlag" ADD COLUMN     "authorizedUsers" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- DropTable
DROP TABLE "_FeatureFlagUsers";
