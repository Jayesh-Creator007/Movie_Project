import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import MovieList from "./pages/MovieList";
import MovieForm from "./pages/MovieForm";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <h2 className="logo">🎬 Movie Admin</h2>
        <div className="nav-links">
          <Link to="/">Movies</Link>
          <Link to="/add">Add Movie</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/add" element={<MovieForm />} />
        <Route path="/edit/:id" element={<MovieForm />} />
      </Routes>

      {/* Toast messages */}
      <ToastContainer position="top-right" autoClose={2000} />
    </BrowserRouter>
  );
}
