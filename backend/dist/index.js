"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const multer_1 = __importDefault(require("multer"));
const express_2 = require("@clerk/express");
const auth_middleware_1 = require("./middleware/auth.middleware");
const PORT = process.env.PORT || 8080;
const CORS = process.env.CORS || "http://192.168.1.6:5173";
const app = (0, express_1.default)();
const storage = multer_1.default.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./uploads");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    },
});
const upload = (0, multer_1.default)({ storage });
app.use((0, cors_1.default)({
    origin: [CORS],
    credentials: true,
}));
app.use(express_1.default.json());
// Test route
app.use("/api/v1/test", (_, res) => {
    res.json({
        message: "Server is running",
        data: null,
        error: null,
    });
    return;
});
// Route imports
const meal_route_1 = __importDefault(require("./routers/meal.route"));
const client_route_1 = __importDefault(require("./routers/client.route"));
const team_route_1 = __importDefault(require("./routers/team.route"));
const user_route_1 = __importDefault(require("./routers/user.route"));
// routing based on the api endpoints
app.use("/api/v1/meal", (0, express_2.clerkMiddleware)(), (0, auth_middleware_1.authorize)(["admin", "team"]), upload.array("diet-images"), meal_route_1.default);
app.use("/api/v1/client", (0, express_2.clerkMiddleware)(), client_route_1.default);
app.use("/api/v1/team", (0, express_2.clerkMiddleware)(), (0, auth_middleware_1.authorize)(["admin", "team"]), team_route_1.default);
app.use("/api/v1/user", (0, express_2.clerkMiddleware)(), (0, auth_middleware_1.authorize)(["admin"]), user_route_1.default);
// serving ther server on PORT
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
