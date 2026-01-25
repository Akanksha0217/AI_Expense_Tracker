const express = require("express");
const router = express.Router();
const { register, login ,getUserInfo} = require("../controllers/authController");
const {authMiddleware} = require("../middleware/authMiddleware.js")


router.post("/register", register);
router.post("/login", login);
router.get("/getUserInfo",authMiddleware, getUserInfo);

module.exports = router;







