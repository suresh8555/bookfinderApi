import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import "./index.css";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async (title) => {
    if (!title) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${title}`
      );
      const data = await res.json();
      if (data.docs.length === 0) {
        setError("No books found. Try another title!");
        setBooks([]);
      } else {
        setBooks(data.docs.slice(0, 12)); 
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="app">
      <h1 className="title">📚 Book Finder</h1>
      <SearchBar onSearch={searchBooks} />
      {loading && <div className="loader"></div>}
      {error && <p className="error">{error}</p>}
      <div className="book-list">
        {books.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}
      </div>
    </div>
  );
}

export default App;
