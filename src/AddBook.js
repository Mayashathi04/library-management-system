import React, { useState, useContext } from 'react';
import { BookContext } from './BookContext';
import { useNavigate } from 'react-router-dom';

const AddBook = () => {
  const [book, setBook] = useState({ title: '', author: '' });
  const [showModal, setShowModal] = useState(false);
  const { dispatch } = useContext(BookContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ 
      type: 'ADD_BOOK', 
      payload: { ...book, id: Date.now() } 
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    navigate('/');
  };

  return (
    <>
      {/* Container for the form - this gets blurred */}
      <div className={`container ${showModal ? 'blur-active' : ''}`}>
        <h2>Add New Book</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Book Title" 
            value={book.title} 
            onChange={(e) => setBook({...book, title: e.target.value})} 
            required 
          />
          <input 
            type="text" 
            placeholder="Author Name" 
            value={book.author} 
            onChange={(e) => setBook({...book, author: e.target.value})} 
            required 
          />
          <button type="submit">Add to Library</button>
        </form>
      </div>

      {/* Modal - outside the container so it stays SHARP */}
      {showModal && (
        <div className="modal-overlay">
          <div className="custom-modal">
            <h3>Success!</h3>
            <p>Book added successfully!</p>
            <button onClick={handleCloseModal}>OK</button>
          </div>
        </div>
      )}
    </>
  );
};

export default AddBook;