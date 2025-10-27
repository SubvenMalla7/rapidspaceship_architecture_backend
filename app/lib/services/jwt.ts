import jwt from "jsonwebtoken";

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET || "access_secret";
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || "refresh_secret";
const ACCESS_EXP = process.env.ACCESS_TOKEN_EXPIRES_IN || "15m";
const REFRESH_EXP: string = process.env.REFRESH_TOKEN_EXPIRES_IN || "7d";

// Access token generation for user
export function signAccessToken(payload: object) {
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXP } as any);
}

// Refresh token generation for user
export function signRefreshToken(payload: object) {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXP } as any);
}

// Access Token Verification for user
export function verifyAccessToken(token: string) {
  return jwt.verify(token, ACCESS_SECRET);
}

// Refresh Token Verification for user
export function verifyRefreshToken(token: string) {
  return jwt.verify(token, REFRESH_SECRET);
}
