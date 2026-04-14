import bcrypt from "bcryptjs";
import prisma from "../lib/prisma";
import { generateToken } from "../utils/jwt";

export const registerService = async (body: any) => {
    const { fullName, email, password } = body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) throw new Error("Email already exists");

    const username = email.split("@")[0] + Math.floor(Math.random() * 1000);
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: { full_name: fullName, username, email, password: hashedPassword },
    });

    const token = generateToken(user.id);
    return { token, user: { id: user.id, fullName: user.full_name, email: user.email, username: user.username } };
};

export const loginService = async (body: any) => {
    const { emailOrUsername, password } = body;

    const user = await prisma.user.findFirst({
        where: { OR: [{ email: emailOrUsername }, { username: emailOrUsername }] },
    });

    if (!user) throw new Error("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Wrong password");

    const token = generateToken(user.id);
    return { token, user: { id: user.id, fullName: user.full_name, email: user.email, username: user.username} };
};