const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  followUser,
  unfollowUser,
  getUserProfile,
  getAllUsers,
} = require("../controllers/userController");

router.get("/", getAllUsers);

router.post(
  "/follow/:id",
  authMiddleware,
  followUser
);

router.post(
  "/unfollow/:id",
  authMiddleware,
  unfollowUser
);

router.get("/:id", getUserProfile);

module.exports = router;