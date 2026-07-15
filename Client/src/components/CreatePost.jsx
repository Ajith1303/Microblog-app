import { useState } from "react";
import API from "../services/api";

function CreatePost({ fetchPosts }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("content", content);

      if (image) {
        formData.append("image", image);
      }

      await API.post(
        "/posts",
        formData,
        {
          headers: {
            Authorization: token,
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setContent("");
      setImage(null);

      fetchPosts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-xl shadow-md"
    >
      <textarea
        placeholder="What's happening?"
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        className="w-full border border-gray-300 rounded-lg p-3 min-h-[120px] outline-none"
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setImage(e.target.files[0])
        }
        className="mt-3 block"
      />

      {image && (
        <img
          src={URL.createObjectURL(image)}
          alt="preview"
          className="mt-4 rounded-lg max-h-60"
        />
      )}

      <button
        type="submit"
        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        Post
      </button>
    </form>
  );
}

export default CreatePost;