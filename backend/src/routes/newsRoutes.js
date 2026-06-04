const express = require("express");
const router = express.Router();

const {
  getCategoryNews,
} = require("../controllers/newsController");

router.get("/:category", getCategoryNews);

module.exports = router;