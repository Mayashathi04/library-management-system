import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css'; 
import { BookProvider } from './BookContext';
import BookList from './BookList';
import AddBook from './AddBook';

function App() {
  return (
    <BookProvider>
      <Router>
        <nav>
          <Link to="/">View Library</Link>
          <Link to="/add">Add New Book</Link>
        </nav>

        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/add" element={<AddBook />} />
        </Routes>
      </Router>
    </BookProvider>
  );
}

export default App;