import { useState } from "react";
import API from "../services/api";

function PostCard({ post, fetchPosts }) {
  const currentUser = JSON.parse(
    localStorage.getItem("user")
  );

  const [loading, setLoading] =
    useState(false);

  const isLiked = post.likes?.includes(
    currentUser._id
  );

  const handleLike = async () => {
    try {
      setLoading(true);

      const token =
        localStorage.getItem("token");

      await API.post(
        `/posts/like/${post._id}`,
        {},
        {
          headers: {
            Authorization: token,
          },
        }
      );

      fetchPosts();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUnlike = async () => {
    try {
      setLoading(true);

      const token =
        localStorage.getItem("token");

      await API.post(
        `/posts/unlike/${post._id}`,
        {},
        {
          headers: {
            Authorization: token,
          },
        }
      );

      fetchPosts();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-6 hover:shadow-lg transition">
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-lg">
            {post.author?.username
              ?.charAt(0)
              .toUpperCase()}
          </div>

          <div>
            <h3 className="font-bold text-lg">
              {post.author?.username}
            </h3>

            <p className="text-sm text-gray-500">
              {new Date(
                post.createdAt
              ).toLocaleString()}
            </p>
          </div>
        </div>

        <p className="text-gray-800 whitespace-pre-wrap">
          {post.content}
        </p>
      </div>

      {post.image && (
        <img
          src={post.image}
          alt="post"
          className="w-full max-h-[600px] object-cover"
        />
      )}

      <div className="flex justify-between items-center px-5 py-3 border-t">
        <div>
          {isLiked ? (
            <button
              disabled={loading}
              onClick={handleUnlike}
              className="text-red-500 font-medium"
            >
              ❤️ Unlike
            </button>
          ) : (
            <button
              disabled={loading}
              onClick={handleLike}
              className="text-gray-700 font-medium"
            >
              🤍 Like
            </button>
          )}

          <span className="ml-3 text-gray-600">
            {post.likes?.length || 0} Likes
          </span>
        </div>

        <button className="text-blue-500 font-medium">
          💬 Comment
        </button>
      </div>
    </div>
  );
}

export default PostCard;