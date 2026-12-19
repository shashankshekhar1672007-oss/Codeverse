const router = require("express").Router();
const auth = require("../middleware/auth");
const c = require("../controllers/dailyController");

router.use(auth);
router.get("/", c.getToday);

module.exports = router;
