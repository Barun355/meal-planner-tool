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
const express_2 = require("@clerk/express");
const router = (0, express_1.Router)();
router.get("", (_, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield db_1.prisma.users.findMany();
        if (users.length > 0) {
            console.log(users);
            res
                .json({
                data: users,
                message: "Users retrived",
                error: null,
            })
                .status(200);
            return;
        }
        res
            .json({
            data: null,
            message: "No users in the Platform",
            error: "No users in the platform",
        })
            .status(404);
        return;
    }
    catch (error) {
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
router.post("", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { firstName, lastName, email, role, contactNumber } = req.body;
    if (!firstName && !lastName && !email && !contactNumber && !role) {
        res
            .json({
            data: null,
            message: "FirstName, LastName, Email, Assign Coach ID & ContactNumber are required",
            error: "FirstName, LastName, Email, Assign Coach ID & ContactNumber are required",
        })
            .status(401);
        return;
    }
    try {
        const existingUser = yield db_1.prisma.users.findFirst({
            where: {
                email,
            },
            select: {
                id: true,
            },
        });
        console.log(existingUser);
        if (existingUser === null || existingUser === void 0 ? void 0 : existingUser.id) {
            res
                .json({
                data: null,
                message: "User already exists",
                error: "User already exists",
            })
                .status(401);
            return;
        }
        const clerkUser = yield express_2.clerkClient.users.createUser({
            firstName: firstName[0].toUpperCase() + firstName.slice(1, firstName.length).toLowerCase(),
            lastName: lastName[0].toUpperCase() + lastName.slice(1, lastName.length).toLowerCase(),
            username: firstName.toLowerCase().replaceAll(' ', '') + "_" + lastName.toLowerCase().replaceAll(' ', ''),
            password: firstName[0].toUpperCase() + firstName.slice(1, firstName.length).toLowerCase(),
            emailAddress: [email],
            skipPasswordChecks: true,
            publicMetadata: {
                role,
            },
        });
        console.log("User route POST: ", clerkUser);
        if (clerkUser.id) {
            const newUser = yield db_1.prisma.users.create({
                data: {
                    id: clerkUser.id,
                    firstName: clerkUser === null || clerkUser === void 0 ? void 0 : clerkUser.firstName,
                    lastName: clerkUser === null || clerkUser === void 0 ? void 0 : clerkUser.lastName,
                    email: clerkUser === null || clerkUser === void 0 ? void 0 : clerkUser.emailAddresses[0].emailAddress,
                    contactNumber: contactNumber,
                    createdAt: new Date(clerkUser.createdAt),
                    role: role === "team" ? "TEAM" : "ADMIN",
                },
            });
            console.log("User route POST: ", newUser);
            res
                .json({
                data: newUser,
                messag: "Client created",
                error: null,
            })
                .status(200);
        }
    }
    catch (error) {
        console.log(error);
        res
            .json({
            data: null,
            message: "User not created. Server error",
            error: error instanceof Error ? error.message : "Server error",
        })
            .status(500);
        return;
    }
}));
router.post("/assign", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { teamId, clientId } = req.body;
    if (!clientId && !teamId) {
        res.json({
            data: null,
            message: "Client Id and Team Id are required",
            error: "Client Id and Team Id are required"
        }).status(403);
        return;
    }
    try {
        const existingTeam = yield db_1.prisma.users.findFirst({
            where: {
                id: teamId
            },
            select: {
                id: true,
                role: true
            }
        });
        if (!(existingTeam === null || existingTeam === void 0 ? void 0 : existingTeam.id)) {
            res.json({
                data: null,
                message: "Team Member not found",
                error: "Team Member not found"
            }).status(403);
            return;
        }
        if (existingTeam.role !== "TEAM") {
            res.json({
                data: null,
                message: "User is not the team member",
                error: "User is not the team member"
            }).status(403);
            return;
        }
        const existingClient = yield db_1.prisma.clients.findFirst({
            where: {
                id: teamId
            },
            select: {
                id: true
            }
        });
        if (!(existingClient === null || existingClient === void 0 ? void 0 : existingClient.id)) {
            res.json({
                data: null,
                message: "Client not found",
                error: "Client not found"
            }).status(403);
            return;
        }
        const assignedClient = yield db_1.prisma.clients.update({
            where: {
                id: clientId
            },
            data: {
                coachId: teamId
            }
        });
        if (!assignedClient.coachId) {
            res.json({
                data: null,
                message: "Client not assigned to team member",
                error: "Client not assigned to team member"
            }).status(403);
            return;
        }
        res.json({
            data: assignedClient,
            message: "Client is assigned to Coach",
            error: null
        });
        return;
    }
    catch (error) {
        res.json({
            data: null,
            message: "Server error",
            error: error instanceof Error ? error.message : "Server error"
        });
    }
}));
exports.default = router;
