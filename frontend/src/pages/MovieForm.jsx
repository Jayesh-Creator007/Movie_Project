import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const API = "http://localhost:5000/api/blog";

export default function MovieForm() {
  const [movie, setMovie] = useState({
    b_title: "",
    b_category: "",
    b_desc: ""
  });

  const [image, setImage] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();

  // Load movie for edit
  useEffect(() => {
    if (id) {
      axios.get(`${API}/${id}`)
        .then(res => {
          setMovie({
            b_title: res.data.b_title,
            b_category: res.data.b_category,
            b_desc: res.data.b_desc
          });
        })
        .catch(() => toast.error("Failed to load movie ❌"));
    }
  }, [id]);

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("b_title", movie.b_title);
    formData.append("b_category", movie.b_category);
    formData.append("b_desc", movie.b_desc);
    if (image) formData.append("b_image", image);

    try {
      if (id) {
        await axios.put(`${API}/${id}`, formData);
        toast.success("Movie updated successfully ✏️");
      } else {
        await axios.post(API, formData);
        toast.success("Movie added successfully 🎬");
      }
      navigate("/");
    } catch (err) {
      toast.error("Something went wrong ❌");
    }
  };

  return (
    <div className="form-container">
      <h2>{id ? "Update Movie" : "Add Movie"}</h2>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          name="b_title"
          placeholder="Movie Title"
          value={movie.b_title}
          onChange={handleChange}
          required
        />

        <input
          name="b_category"
          placeholder="Category"
          value={movie.b_category}
          onChange={handleChange}
          required
        />

        <textarea
          name="b_desc"
          placeholder="Description"
          value={movie.b_desc}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          name="b_image"
          onChange={handleFileChange}
          required={!id}
        />

        <button type="submit">
          {id ? "Update Movie" : "Add Movie"}
        </button>
      </form>
    </div>
  );
}
