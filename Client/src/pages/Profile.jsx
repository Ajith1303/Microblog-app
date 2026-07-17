import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Profile() {
  const [userData, setUserData] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const fetchProfile = async () => {
    try {
      const res = await API.get(
        `/users/${user._id}`
      );

      setUserData(res.data);
      setBio(res.data.bio || "");
    } catch (error) {
      console.log(error);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await API.get(
        `/posts/user/${user._id}`
      );

      setPosts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateProfile = async () => {
    try {
      const token =
        localStorage.getItem("token");

      await API.put(
        "/users/update",
        { bio },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setUserData({
        ...userData,
        bio,
      });

      setIsEditing(false);
    } catch (error) {
      console.log(error);
    }
  };

  const deletePost = async (id) => {
    try {
      const token =
        localStorage.getItem("token");

      await API.delete(
        `/posts/${id}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setPosts(
        posts.filter(
          (post) => post._id !== id
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchPosts();
  }, []);

  if (!userData) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-bold">
          Loading...
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-3xl mx-auto mt-8 px-4">
        
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
          
          <div className="flex items-center gap-5">
            
            <div className="w-24 h-24 rounded-full bg-blue-600 shadow-lg ring-4 ring-blue-100 flex items-center justify-center text-white text-4xl font-bold">
              {userData.username
                .charAt(0)
                .toUpperCase()}
            </div>

            <div>
              <h1 className="text-3xl font-bold">
                {userData.username}
              </h1>

              <p className="text-gray-500">
                {userData.email}
              </p>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-8">
            
            <div className="flex justify-between items-center">
              
              <h3 className="font-semibold text-lg">
                Bio
              </h3>

              {!isEditing ? (
                <button
                  onClick={() =>
                    setIsEditing(true)
                  }
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Edit Profile
                </button>
              ) : (
                <button
                  onClick={updateProfile}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  Save
                </button>
              )}
            </div>

            {isEditing ? (
              <textarea
                value={bio}
                onChange={(e) =>
                  setBio(e.target.value)
                }
                rows="4"
                className="w-full border border-gray-300 rounded-xl p-3 mt-3 outline-none"
                placeholder="Write your bio..."
              />
            ) : (
              <p className="text-gray-700 mt-3">
                {userData.bio ||
                  "No bio added yet"}
              </p>
            )}
          </div>

          {/* Stats */}
          <div className="flex gap-12 mt-8 border-t pt-6">
            
            <div>
              <h2 className="text-2xl font-bold">
                {userData.followers.length}
              </h2>

              <p className="text-gray-500">
                Followers
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                {userData.following.length}
              </h2>

              <p className="text-gray-500">
                Following
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                {posts.length}
              </h2>

              <p className="text-gray-500">
                Posts
              </p>
            </div>
          </div>
        </div>

        {/* My Posts */}
        <div className="mt-8">
          
          <h2 className="text-2xl font-bold mb-4">
            My Posts
          </h2>

          {posts.length === 0 ? (
            <div className="bg-white p-6 rounded-xl shadow-md">
              <p className="text-gray-500">
                No posts yet
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post._id}
                className="bg-white rounded-2xl shadow-md overflow-hidden mb-6"
              >
                <div className="p-5">
                  
                  <p className="text-gray-800 mb-3">
                    {post.content}
                  </p>

                  {post.image && (
                    <img
                      src={post.image}
                      alt="post"
                      className="w-full rounded-xl"
                    />
                  )}

                  <div className="flex justify-between items-center mt-4">
                    
                    <span className="text-gray-600">
                      ❤️ {post.likes.length} Likes
                    </span>

                    <button
                      onClick={() =>
                        deletePost(post._id)
                      }
                      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Profile;