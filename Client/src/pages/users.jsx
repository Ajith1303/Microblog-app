import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Users() {
  const [users, setUsers] = useState([]);
  const [currentUserData, setCurrentUserData] = useState(null);

  const currentUser = JSON.parse(
    localStorage.getItem("user")
  );

  const fetchUsers = async () => {
    try {
      const usersRes = await API.get("/users");

      const profileRes = await API.get(
        `/users/${currentUser._id}`
      );

      setCurrentUserData(profileRes.data);

      setUsers(
        usersRes.data.filter(
          (user) => user._id !== currentUser._id
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const followUser = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        `/users/follow/${id}`,
        {},
        {
          headers: {
            Authorization: token,
          },
        }
      );

      await fetchUsers();
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
          "Follow Failed"
      );
    }
  };

  const unfollowUser = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        `/users/unfollow/${id}`,
        {},
        {
          headers: {
            Authorization: token,
          },
        }
      );

      await fetchUsers();
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
          "Unfollow Failed"
      );
    }
  };

  if (!currentUserData) {
    return <h2 className="p-10">Loading...</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">
          Discover Users
        </h1>

        {users.map((user) => {
          const isFollowing =
            currentUserData.following?.some(
              (f) =>
                (f._id || f).toString() ===
                user._id.toString()
            );

          return (
            <div
              key={user._id}
              className="bg-white p-5 rounded-xl shadow-md mb-4 flex justify-between items-center"
            >
              <div>
                <h2 className="font-bold text-lg">
                  {user.username}
                </h2>

                <p className="text-gray-500">
                  {user.email}
                </p>
              </div>

              {isFollowing ? (
                <button
                  onClick={() =>
                    unfollowUser(user._id)
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Unfollow
                </button>
              ) : (
                <button
                  onClick={() =>
                    followUser(user._id)
                  }
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Follow
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Users;