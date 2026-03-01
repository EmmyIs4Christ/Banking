"use server";
import { JWTPayload, jwtVerify, SignJWT } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export const signToken = async (userId: string, email: string): Promise<string> => {
  const token: string = await new SignJWT({ userId, email })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1d")
    .sign(secret);
  return token;
};

export const verifyToken = async (token: string): Promise<JWTPayload | null> => {
  try {
    const decoded = await jwtVerify(token, secret);
    return decoded.payload;
  } catch (error) {
    console.log("error from jwt", error);
    return null;
  }
};
