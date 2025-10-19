import { Router } from "express"


const router = Router();


router.get("/", async (req, res) => {
    // TODO: Get all the templates. Also can add filters like sort by name or get template by category.
    const { category, sortBy } = req.query;
    try {
        const templates = await prisma.mealTemplate.findMany({
            where: {
                category: category ? String(category) : undefined,
            },
            orderBy: {
                name: sortBy === 'name' ? 'asc' : undefined,
                createdAt: 'desc',
            }
        });
        res.json({
            data: templates,
            message: "Templates retrieved successfully",
            error: null,
        });
    } catch (error) {
        res.status(500).json({
            data: null,
            message: "Server error",
            error: error instanceof Error ? error.message : "Server error",
        });
    }
})

router.post("/", async (req, res) => {
    /**
     * Create template route, which will take the details of the route like:
     * Title, Description, mealTime, targetAudience, standardPortionSize, commonInstruction, duration and the base meals.
     * 
     * NOTE:
     * 1. Team can either create template from scratch.
     * 2. Team can also create template from the meal of the existing clients by copy pasting it.
     * 
     */
    const { userId } = getAuth(req);
    const templateData = req.body;

    if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    try {
        const newTemplate = await prisma.mealTemplate.create({
            data: {
                ...templateData,
                createdBy: userId,
            },
        });
        res.status(201).json({
            data: newTemplate,
            message: "Template created successfully",
            error: null,
        });
    } catch (error) {
        res.status(500).json({
            data: null,
            message: "Server error",
            error: error instanceof Error ? error.message : "Server error",
        });
    }
})
})

router.put("/", async (req, res) => {
    /**
     * Update multiple part of the template like meal time, meals etc at a time.
     */
    const { templateId } = req.params;
    const updateData = req.body;

    try {
        const updatedTemplate = await prisma.mealTemplate.update({
            where: { id: templateId },
            data: updateData,
        });
        res.json({
            data: updatedTemplate,
            message: "Template updated successfully",
            error: null,
        });
    } catch (error) {
        res.status(500).json({
            data: null,
            message: "Server error",
            error: error instanceof Error ? error.message : "Server error",
        });
    }
})


export default router;