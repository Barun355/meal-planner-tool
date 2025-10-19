import { Router } from "express"


const router = Router();


router.get("/", async (req, res) => {
    // TODO: Get all the templates. Also can add filters like sort by name or get template by category.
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
})

router.put("/", async (req, res) => {
    /**
     * Update multiple part of the template like meal time, meals etc at a time.
     */
})

router.patch("/", async (req, res) => {
    /**
     * Update a specific part of the template like meal time, meals etc.
     */
})

export default router;