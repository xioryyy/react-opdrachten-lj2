import { useState } from "react";
import Book from "./Book";
import booksData from "./data.js";

function Booklist() {
  const [books, setBooks] = useState(booksData);

  return (
    <div className="book-list">
      {books.map((book, index) => (
        <Book
          key={index}
          title={book.title}
          author={book.author}
          image={book.image}
        />
      ))}
    </div>
  );
}

export default Booklist;