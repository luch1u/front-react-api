import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import BookService from "../services/BookService";
const BookList = () => {
    const [books, setBooks] = useState([]);
    const navigate = useNavigate();
    
    useEffect(() => {
        fetchBooks();
    }, []);
    const fetchBooks = () => {
        BookService.getAllBooks()
            .then((response) => {
                console.log("Response data:", response.data); // Debug: ver estructura de datos
                // Manejar tanto response.data como response.data.data
                const booksData = Array.isArray(response.data) 
                    ? response.data 
                    : response.data.data || response.data;
                setBooks(booksData || []);
            })
            .catch((error) => {
                console.log("Error fetching books:", error);
            });
    };
    const deleteBook = (id) => {
        BookService.deleteBook(id)
            .then(() => {
                fetchBooks();
            })
            .catch((error) => {
                console.log("Error deleting book:", error);
            });
    };
    return (
        <div>
            <h2>Book List</h2>
            <div style={{ marginBottom: '20px' }}>
                <Link to="/add">Add New Book</Link>
                <button 
                    onClick={() => navigate('/home')} 
                    style={{ marginLeft: '10px', padding: '8px 16px', cursor: 'pointer' }}
                >
                    Go to Home Gemini
                </button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {books.map((book) => (
                        <tr key={book.id}>
                            <td>{book.title || book.titulo}</td>
                            <td>{book.author || book.autor}</td>
                            <td>
                                <Link to={`/edit/${book.id}`}>Edit</Link>
                                <button onClick={() => deleteBook(book.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default BookList;
