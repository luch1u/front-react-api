import React from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import HomeGemini from "./components/HomeGemini";

function AppContent() {
    const location = useLocation();
    const isHomePage = location.pathname === "/home";

    return (
        <div>
            {!isHomePage && <h1>Book Management System</h1>}
            <Routes>
                <Route path="/" element={<BookList />} />
                <Route path="/add" element={<BookForm />} />
                <Route path="/edit/:id" element={<BookForm />} />
                <Route path="/home" element={<HomeGemini />} />
            </Routes>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}
export default App;
