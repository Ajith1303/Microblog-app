import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1
          className="text-2xl font-bold cursor-pointer"
          onClick={() => navigate("/")}
        >
          MicroBlog... 
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/")}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
          >
            Home
          </button>

          <button
            onClick={() => navigate("/users")}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
          >
            Users
          </button>

          <button
            onClick={() =>
              navigate(`/profile/${user?._id}`)
            }
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
          >
            Profile
          </button>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded-lg font-semibold hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
