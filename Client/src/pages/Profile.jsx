import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Profile() {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user")
    );

    const fetchProfile = async () => {
      try {
        const res = await API.get(
          `/users/${user._id}`
        );

        setUserData(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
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

      <div className="max-w-2xl mx-auto mt-8">
        <div className="bg-white rounded-2xl shadow-md p-8">
          
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold">
              {userData.username.charAt(0).toUpperCase()}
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

          <div className="mt-6">
            <h3 className="font-semibold text-lg">
              Bio
            </h3>

            <p className="text-gray-700 mt-2">
              {userData.bio || "No bio added yet"}
            </p>
          </div>

          <div className="flex gap-10 mt-8 border-t pt-5">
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
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;