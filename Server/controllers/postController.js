const Post = require("../models/Post");
const User = require("../models/User");

const createPost = async (req, res) => {
  try {
    const post = await Post.create({
      content: req.body.content,
      image: req.file ? req.file.path : "",
      author: req.user.id,
    });

    res.status(201).json(post);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getFeedPosts = async (req, res) => {
  try {
    const currentUser = await User.findById(
      req.user.id
    );

    const posts = await Post.find({
      author: {
        $in: currentUser.following,
      },
    })
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

const likePost = async (req, res) => {
  try {
    const post = await Post.findById(
      req.params.id
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (
      post.likes.includes(req.user.id)
    ) {
      return res.status(400).json({
        message: "Already liked",
      });
    }

    post.likes.push(req.user.id);

    await post.save();

    res.json({
      message: "Post liked successfully",
      likes: post.likes.length,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const unlikePost = async (req, res) => {
  try {
    const post = await Post.findById(
      req.params.id
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    post.likes = post.likes.filter(
      (id) =>
        id.toString() !== req.user.id
    );

    await post.save();

    res.json({
      message: "Post unliked successfully",
      likes: post.likes.length,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(
      req.params.id
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (
      post.author.toString() !==
      req.user.id
    ) {
      return res.status(403).json({
        message:
          "You can delete only your posts",
      });
    }

    await Post.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getUserPosts = async (
  req,
  res
) => {
  try {
    const posts = await Post.find({
      author: req.params.userId,
    })
      .populate(
        "author",
        "username email"
      )
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createPost,
  getPosts,
  getFeedPosts,
  likePost,
  unlikePost,
  deletePost,
  getUserPosts,
};