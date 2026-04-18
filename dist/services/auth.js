"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginService = exports.registerService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = __importDefault(require("../lib/prisma"));
const jwt_1 = require("../utils/jwt");
const registerService = async (body) => {
    const { fullName, email, password } = body;
    const existingUser = await prisma_1.default.user.findUnique({ where: { email } });
    if (existingUser)
        throw new Error("Email already exists");
    const username = email.split("@")[0] + Math.floor(Math.random() * 1000);
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    const user = await prisma_1.default.user.create({
        data: { full_name: fullName, username, email, password: hashedPassword },
    });
    const token = (0, jwt_1.generateToken)(user.id);
    return { token, user: { id: user.id, fullName: user.full_name, email: user.email, username: user.username } };
};
exports.registerService = registerService;
const loginService = async (body) => {
    const { emailOrUsername, password } = body;
    const user = await prisma_1.default.user.findFirst({
        where: { OR: [{ email: emailOrUsername }, { username: emailOrUsername }] },
    });
    if (!user)
        throw new Error("User not found");
    const isMatch = await bcryptjs_1.default.compare(password, user.password);
    if (!isMatch)
        throw new Error("Wrong password");
    const token = (0, jwt_1.generateToken)(user.id);
    return { token, user: { id: user.id, fullName: user.full_name, email: user.email, username: user.username } };
};
exports.loginService = loginService;
//# sourceMappingURL=auth.js.map