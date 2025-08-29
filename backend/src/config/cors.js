const cors = require("cors");
const { env } = require("./env");

const allowedOrigins = [env.UI_URL, "http://localhost:5173", "http://localhost:5174"];

const corsPolicy = cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: [
    "Content-Type",
    "Accept",
    "Origin",
    "X-CSRF-TOKEN",
    "x-csrf-token"
  ],
  credentials: true,
});

module.exports = { corsPolicy };
