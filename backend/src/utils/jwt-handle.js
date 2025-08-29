const jwt = require("jsonwebtoken");
const { ApiError } = require("./api-error");

const generateToken = (payload, secret, time) => {
    // Support env values provided in milliseconds (optionally with inline comments)
    // jsonwebtoken expects expiresIn in seconds (number) or a string like "15m".
    // Try to parse a number; if present, treat as milliseconds and convert to seconds.
    const parsed = parseInt(String(time), 10);
    const expiresIn = Number.isFinite(parsed) ? Math.max(1, Math.floor(parsed / 1000)) : time;
    return jwt.sign(payload, secret, { expiresIn });
}

const verifyToken = (token, secret) => {
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            throw new ApiError(400, "Token expired");
        }
        return null;
    }
}

module.exports = {
    generateToken,
    verifyToken,
};
