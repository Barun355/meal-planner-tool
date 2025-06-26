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
const auth_middleware_1 = require("../middleware/auth.middleware");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
router.get("/", (0, auth_middleware_1.authorize)(["admin", "team"]), (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { userId } = (0, express_2.getAuth)(req);
    const role = (_a = (yield express_2.clerkClient.users.getUser(userId)).publicMetadata) === null || _a === void 0 ? void 0 : _a.role;
    console.log(role);
    try {
        const clients = yield db_1.prisma.clients.findMany({
            select: {
                id: true,
                coachId: true,
                user: {
                    select: {
                        firstName: true,
                        lastName: true,
                    },
                },
            },
        });
        if (!clients) {
            res
                .json({
                data: null,
                message: "No user found",
                error: "No user found",
            })
                .status(404);
        }
        const mapClient = clients.map((client) => {
            const userName = client.user.lastName !== ""
                ? client.user.firstName.toLowerCase().replaceAll(" ", "") +
                    "_" +
                    client.user.lastName.toLowerCase().replaceAll(" ", "")
                : client.user.firstName.toLowerCase().replaceAll(" ", "");
            return {
                userName,
                id: client.id,
                coachId: client.coachId,
            };
        });
        res
            .json({
            data: role === "admin"
                ? mapClient
                : mapClient.filter((client) => client.coachId === userId),
            error: null,
            message: "client fetched success fully",
        })
            .status(200);
    }
    catch (error) {
        console.log(error);
        res
            .json({
            data: null,
            error: error instanceof Error ? error.message : "Server error",
            message: "client fetched success fully",
        })
            .status(500);
    }
    return;
}));
router.post("/", (0, auth_middleware_1.authorize)(["team", "admin"]), (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { firstName, lastName, email, contactNumber, coachId } = req.body;
    if (!firstName && !lastName && !email && !contactNumber && !coachId) {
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
        const existingClient = yield db_1.prisma.users.findFirst({
            where: {
                email,
            },
            select: {
                id: true,
                client: {
                    select: {
                        id: true,
                    },
                },
            },
        });
        console.log(existingClient);
        if ((existingClient === null || existingClient === void 0 ? void 0 : existingClient.id) && ((_a = existingClient.client) === null || _a === void 0 ? void 0 : _a.id)) {
            res
                .json({
                data: null,
                message: "Client already exists",
                error: "Client already exists",
            })
                .status(401);
            return;
        }
        console.log(typeof [contactNumber], typeof contactNumber, String(contactNumber));
        const username = lastName !== ""
            ? firstName.toLowerCase().replaceAll(" ", "") +
                "_" +
                lastName.toLowerCase().replaceAll(" ", "")
            : firstName.toLowerCase().replaceAll(" ", "");
        const clerkUser = yield express_2.clerkClient.users.createUser({
            firstName,
            lastName,
            username,
            password: firstName,
            emailAddress: [email],
            skipPasswordChecks: true,
            publicMetadata: {
                role: client_1.Role.CLIENT.toLowerCase(),
            },
        });
        console.log("Client route POST: ", clerkUser);
        if (clerkUser.id) {
            const newUser = yield db_1.prisma.users.create({
                data: {
                    id: clerkUser.id,
                    firstName: clerkUser === null || clerkUser === void 0 ? void 0 : clerkUser.firstName,
                    lastName: clerkUser === null || clerkUser === void 0 ? void 0 : clerkUser.lastName,
                    email: clerkUser === null || clerkUser === void 0 ? void 0 : clerkUser.emailAddresses[0].emailAddress,
                    contactNumber: contactNumber,
                    createdAt: new Date(clerkUser.createdAt),
                    role: "CLIENT",
                },
            });
            console.log("Client route POST: ", newUser);
            if (newUser.id) {
                const newClient = yield db_1.prisma.clients.create({
                    data: {
                        userId: clerkUser.id,
                        coachId,
                    },
                });
                console.log("Client route POST: ", newClient);
                if (newClient.id) {
                    res
                        .json({
                        data: newClient,
                        messag: "Client created",
                        error: null,
                    })
                        .status(200);
                }
            }
        }
    }
    catch (error) {
        console.log(error);
        res
            .json({
            data: null,
            message: "Client not created. Server error",
            error: error instanceof Error ? error.message : "Server error",
        })
            .status(500);
        return;
    }
}));
exports.default = router;
