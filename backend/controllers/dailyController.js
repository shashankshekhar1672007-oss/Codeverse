const asyncHandler = require("../utils/asyncHandler");
const { getDailyChallenge } = require("../services/dailyService");

exports.getToday = asyncHandler(async (req, res) => {
  res.json({ data: await getDailyChallenge(req.user._id) });
});
