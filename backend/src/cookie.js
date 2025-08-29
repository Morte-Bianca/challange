const { env } = require("./config");

const cookieOptions = {
  secure: false,
  sameSite: "lax",
  domain: env.COOKIE_DOMAIN,
};

// Helper to safely parse numeric envs that might include inline comments
const parseMs = (val) => {
  if (val == null) return undefined;
  const n = parseInt(String(val), 10);
  return Number.isFinite(n) ? n : undefined;
};

const setAccessTokenCookie = (res, accessToken) => {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    maxAge: parseMs(env.JWT_ACCESS_TOKEN_TIME_IN_MS),
    ...cookieOptions,
  });
};
const setRefreshTokenCookie = (res, refreshToken) => {
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    maxAge: parseMs(env.JWT_REFRESH_TOKEN_TIME_IN_MS),
    ...cookieOptions,
  });
};
const setCsrfTokenCookie = (res, csrfToken) => {
  res.cookie("csrfToken", csrfToken, {
    httpOnly: false,
    maxAge: parseMs(env.CSRF_TOKEN_TIME_IN_MS),
    ...cookieOptions,
  });
};
const setAllCookies = (res, accessToken, refreshToken, csrfToken) => {
  setAccessTokenCookie(res, accessToken);
  setRefreshTokenCookie(res, refreshToken);
  setCsrfTokenCookie(res, csrfToken);
};

const clearAllCookies = (res) => {
  res.clearCookie("accessToken", cookieOptions);
  res.clearCookie("refreshToken", cookieOptions);
  res.clearCookie("csrfToken", cookieOptions);
};

module.exports = {
  setAccessTokenCookie,
  setRefreshTokenCookie,
  setCsrfTokenCookie,
  setAllCookies,
  clearAllCookies,
};
