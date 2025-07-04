/*
  Warnings:

  - You are about to drop the column `authorizedUser` on the `FeatureFlag` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "FeatureFlag" DROP CONSTRAINT "FeatureFlag_authorizedUser_fkey";

-- AlterTable
ALTER TABLE "FeatureFlag" DROP COLUMN "authorizedUser";

-- CreateTable
CREATE TABLE "_FeatureFlagUsers" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_FeatureFlagUsers_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_FeatureFlagUsers_B_index" ON "_FeatureFlagUsers"("B");

-- AddForeignKey
ALTER TABLE "_FeatureFlagUsers" ADD CONSTRAINT "_FeatureFlagUsers_A_fkey" FOREIGN KEY ("A") REFERENCES "FeatureFlag"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_FeatureFlagUsers" ADD CONSTRAINT "_FeatureFlagUsers_B_fkey" FOREIGN KEY ("B") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
