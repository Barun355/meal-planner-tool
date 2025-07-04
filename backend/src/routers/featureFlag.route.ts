import { Router } from "express";
import { prisma } from "../db";

const router = Router();

router.get("/:featureName", async (req, res) => {
    const { featureName } = req.params;

    if (!featureName) {
        throw new Error("Feature name is required");
    }
    console.log(featureName)
    try {
        const featureFlag = await prisma.featureFlag.findFirst({
            where: {
                name: featureName
            }
        })
        console.log(featureFlag)

        if (!featureFlag?.id) {
            throw new Error("Feature flag not found");
        }

        res.json({
            data: featureFlag,
            error: null,
            message: "Feature flag fetched successfully"
        })
    } catch (error) {
        res.json({
            data: null,
            error: error instanceof Error ? error.message : "Server error",
            message: "Error fetching feature flags"
        })
    }
})



export default router;