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
exports.authorize = void 0;
const express_1 = require("@clerk/express");
const authorize = (roles) => {
    return (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { userId } = (0, express_1.getAuth)(req);
            console.log(userId);
            if (!userId) {
                res.json({
                    data: null,
                    message: "Please login first",
                    error: "User need to sigin first to get access to this route",
                }).status(401);
                return;
            }
            const { publicMetadata } = yield express_1.clerkClient.users.getUser(userId);
            const role = publicMetadata === null || publicMetadata === void 0 ? void 0 : publicMetadata.role;
            if (roles.includes(role)) {
                next();
            }
            else {
                res.json({
                    data: null,
                    message: "Don't have access to this route",
                    error: "User don't have access to this route.",
                }).status(401);
                return;
            }
        }
        catch (error) {
            res.json({
                data: null,
                message: "Server error",
                error: "Server error"
            }).status(500);
        }
    });
};
exports.authorize = authorize;
