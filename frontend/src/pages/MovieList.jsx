import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const API = "http://localhost:5000/api/blog";
const IMAGE_URL = "http://localhost:5000/uploads";

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  const loadMovies = async () => {
    const res = await axios.get(API);
    setMovies(res.data.records || res.data);
  };

  useEffect(() => {
    loadMovies();
  }, []);

  // ✅ UPDATE CONFIRMATION
  const handleUpdate = async (id) => {
    const result = await Swal.fire({
      title: "Update Movie?",
      text: "You will be redirected to update this movie.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#ffc107",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, update"
    });

    if (result.isConfirmed) {
      navigate(`/edit/${id}`);
    }
  };

  // ✅ DELETE CONFIRMATION
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This movie will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete it!"
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${API}/${id}`);
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Movie deleted successfully",
        timer: 1500,
        showConfirmButton: false
      });
      loadMovies();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Delete failed"
      });
    }
  };

  return (
    <div className="grid">
      {movies.map((movie) => (
        <div className="card" key={movie._id}>
          <img
            src={`${IMAGE_URL}/${movie.b_image}`}
            alt={movie.b_title}
          />

          <div className="card-content">
            <h3>{movie.b_title}</h3>
            <p><b>Category:</b> {movie.b_category}</p>
            <p>{movie.b_desc}</p>

            <div className="btn-group">
              <button
                className="btn-update"
                onClick={() => handleUpdate(movie._id)}
              >
                Update
              </button>

              <button
                className="btn-delete"
                onClick={() => handleDelete(movie._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
