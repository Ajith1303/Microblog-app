const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  createPost,
  getPosts,
  getFeedPosts,
  likePost,
  unlikePost,
  deletePost,
  getUserPosts,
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
  "/user/:userId",
  getUserPosts
); 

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


router.delete(
  "/:id",
  authMiddleware,
  deletePost
); 

module.exports = router;