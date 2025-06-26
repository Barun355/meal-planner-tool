"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const gemini_1 = require("../service/gemini");
const db_1 = require("../db");
const express_2 = require("@clerk/express");
const router = (0, express_1.Router)();
router.post("/new", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const dietImages = req.files;
    const { clientId } = req.body;
    console.log(dietImages, clientId);
    if (!dietImages || dietImages.length === 0) {
        res.status(400).json({
            data: null,
            message: "No files uploaded.",
            error: "Please upload the images to extract the data from.",
        });
        return;
    }
    const config = dietImages.map((image) => ({
        imagePath: image.path,
        mimeType: image.mimetype,
    }));
    try {
        const response = yield (0, gemini_1.getDetailsFromImage)(config);
        if (!response) {
            res
                .json({
                data: null,
                error: "Gemini response not working",
                message: "Gemini not working.",
            })
                .status(500);
            return;
        }
        if (clientId) {
            const { userId } = (0, express_2.getAuth)(req);
            console.log(typeof response, response);
            const mealPlan = yield db_1.prisma.mealPlans.create({
                data: {
                    createdBy: userId,
                    clientId,
                    meals: JSON.stringify(response),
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
    }
    catch (error) {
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
}));
router.post("/history/:clientId", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { clientId } = req.params;
    const mealHistory = yield db_1.prisma.mealPlans.findMany({
        where: {
            clientId,
        },
        orderBy: {
            createdAt: "desc",
        },
    });
    res.json({
        data: mealHistory,
        message: "History retrevied",
        error: null,
    });
    return;
}));
exports.default = router;
