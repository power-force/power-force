import bcrypt from "bcryptjs";

export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
}

export async function comparePassword(
    password: string,
    hashedPassword: string
): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

export function generateOrderNumber(): string {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 999999)
        .toString()
        .padStart(6, "0");
    return `PF-${year}-${random}`;
}

export function formatPrice(price: number): string {
    return price.toLocaleString("ar-EG");
}

export function calculateDiscount(
    oldPrice: number,
    newPrice: number
): number {
    return Math.round(((oldPrice - newPrice) / oldPrice) * 100);
}