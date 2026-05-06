import React, { useContext, useState } from 'react';
import { BookContext } from './BookContext';

const BookList = () => {
  const { state, dispatch } = useContext(BookContext);
  const [searchTerm, setSearchTerm] = useState('');

  // Interactive Search Feature
  const filteredBooks = state.books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Library Collection</h2>
      <input 
        type="text" 
        className="search-bar" 
        placeholder="Search books..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)} 
      />
      
      {filteredBooks.length > 0 ? (
        filteredBooks.map(book => (
          <div key={book.id} className="book-item">
            <div className="book-info">
              <h3>{book.title}</h3>
              <p>by {book.author}</p>
            </div>
            <button 
              className="delete-btn" 
              onClick={() => dispatch({ type: 'DELETE_BOOK', payload: book.id })}
            >
              Remove
            </button>
          </div>
        ))
      ) : (
        <p style={{ textAlign: 'center', color: '#888' }}>No books found.</p>
      )}
    </div>
  );
};

export default BookList;