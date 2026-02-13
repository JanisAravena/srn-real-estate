const { Router } = require("express");
const data = require("../data/spaceships.json");

const router = Router();

router.get("/spaceships", (_req, res) => {
  res.json(data);
});

module.exports = router;
