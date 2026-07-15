import { useEffect, useState } from "react";

import API from "../services/api";

import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

function Home() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get(
        "/posts/feed",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setPosts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-6">
          Home Feed
        </h1>

        <CreatePost fetchPosts={fetchPosts} />

        <div className="mt-6">
          {posts.length === 0 ? (
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <h2 className="text-xl font-semibold">
                No posts in your feed
              </h2>

              <p className="text-gray-500 mt-2">
                Follow some users to see their posts.
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard
  key={post._id}
  post={post}
  fetchPosts={fetchPosts}
/>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;