import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "fallback-secret-change-me";

export function generateToken(payload: object): string {
    return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): jwt.JwtPayload | null {
    try {
        return jwt.verify(token, SECRET) as jwt.JwtPayload;
    } catch {
        return null;
    }
}