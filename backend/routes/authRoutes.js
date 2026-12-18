const router = require("express").Router();
const rateLimit = require("express-rate-limit");
const c = require("../controllers/authController");
const auth = require("../middleware/auth");

const authLimiter = rateLimit({
  windowMs: 15 * 60_000,
  limit: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: { message: "Too many authentication attempts. Try again in a few minutes.", code: "RATE_LIMITED" } },
});

router.post("/register", authLimiter, c.register);
router.post("/login", authLimiter, c.login);
router.get("/me", auth, c.me);
module.exports = router;
