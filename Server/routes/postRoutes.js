const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  createPost,
  getPosts,
  getFeedPosts,
  likePost,
  unlikePost,
} = require("../controllers/postController");

const authMiddleware = require(
  "../middleware/authMiddleware"
);

router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  createPost
);

router.get("/", getPosts);

router.get(
  "/feed",
  authMiddleware,
  getFeedPosts
);

router.post(
  "/like/:id",
  authMiddleware,
  likePost
);

router.post(
  "/unlike/:id",
  authMiddleware,
  unlikePost
);

module.exports = router;