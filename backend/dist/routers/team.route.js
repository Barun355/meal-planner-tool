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
const db_1 = require("../db");
const router = (0, express_1.Router)();
router.get("", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const team = yield db_1.prisma.users.findMany({
            where: {
                role: "TEAM",
            },
            select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                contactNumber: true
            }
        });
        if (team.length > 0) {
            res
                .json({
                data: team,
                message: "Team list found",
                error: null,
            })
                .status(200);
            return;
        }
    }
    catch (error) {
        res.json({
            data: null,
            message: "Server error",
            error: error instanceof Error ? error.message : "Server error",
        });
    }
}));
exports.default = router;
